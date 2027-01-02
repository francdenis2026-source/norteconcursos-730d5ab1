import { acreDate } from "@/lib/acreTime";
import { userStorageKey } from "@/lib/userStorage";
import { PAYMENTS_ENABLED, PAYMENTS_NOTICE } from "../lib/launch.config";
import {
  contests as mockContests,
  questions as mockQuestions,
  disciplines as mockDisciplines,
} from "../data/mock";
import type {
  Contest,
  Question,
  UserResponse,
  PerformanceStats,
  UserStreak,
  Achievement,
  SubscriptionAuditLog,
  UserProfile,
} from "../types";

import { supabase } from "@/integrations/supabase/client";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";

const STORAGE_KEYS = {
  get USER_RESPONSES() {
    return userStorageKey("norte_user_responses");
  },
  get FOCUSED_CONTEST() {
    return userStorageKey("norte_focused_contest");
  },
  get NOTEBOOKS() {
    return userStorageKey("norte_notebooks");
  },
  get STUDY_PLAN() {
    return userStorageKey("norte_study_plan");
  },
  get DEMO_DATA_LOADED() {
    return userStorageKey("norte_demo_loaded");
  },
  get ONBOARDING() {
    return userStorageKey("norte_onboarding");
  },
};

function mapContest(row: Record<string, unknown>): Contest {
  return {
    id: String(row["id"]),
    name: String(row["name"] ?? ""),
    agency: String(row["agency"] ?? ""),
    career: String(row["career"] ?? "Policial") as Contest["career"],
    role: String(row["role"] ?? ""),
    examBoard: String(row["exam_board"] ?? ""),
    educationLevel: String(row["education_level"] ?? "Superior") as Contest["educationLevel"],
    location: String(row["location"] ?? ""),
    status: String(row["status"] ?? "Previsto") as Contest["status"],
    vacancies: Number(row["vacancies"] ?? 0),
    salary: Number(row["salary"] ?? 0),
    // PC-AC: a data oficial retificada manda sobre uma linha antiga do catálogo
    // (antes 24/01/2027; prova em 28/02/2027), para todas as telas contarem igual.
    ...(String(row["id"]).startsWith("pcac-2026-")
      ? { examDate: PCAC_EXAM_DATE }
      : row["exam_date"]
        ? { examDate: String(row["exam_date"]) }
        : {}),
    ...(row["start_date"] ? { startDate: String(row["start_date"]) } : {}),
    ...(row["end_date"] ? { endDate: String(row["end_date"]) } : {}),
    isDemo: Boolean(row["is_demo"]),
    ...(row["registration_url"] ? { registrationUrl: String(row["registration_url"]) } : {}),
    ...(row["official_edital_url"]
      ? { officialEditalUrl: String(row["official_edital_url"]) }
      : {}),
    ...(row["study_tips"] ? { studyTips: String(row["study_tips"]) } : {}),
  };
}

const PC_ACRE_CONTESTS: Contest[] = [
  { id: "pcac-2026-investigador", name: "PC-AC 001/2026", agency: "Polícia Civil do Acre", career: "Policial", role: "Oficial Investigador de Polícia", examBoard: "IDECAN", educationLevel: "Superior", location: "Acre", status: "Edital Publicado", vacancies: 74, salary: 6342.07, examDate: "2027-02-28", isDemo: false },
  { id: "pcac-2026-delegado", name: "PC-AC 001/2026", agency: "Polícia Civil do Acre", career: "Policial", role: "Delegado de Polícia Civil", examBoard: "IDECAN", educationLevel: "Superior", location: "Acre", status: "Edital Publicado", vacancies: 8, salary: 19506.66, examDate: "2027-02-28", isDemo: false },
  { id: "pcac-2026-perito", name: "PC-AC 001/2026", agency: "Polícia Civil do Acre", career: "Policial", role: "Perito Criminal", examBoard: "IDECAN", educationLevel: "Superior", location: "Acre", status: "Edital Publicado", vacancies: 11, salary: 14629.25, examDate: "2027-02-28", isDemo: false },
];

export const MockService = {
  // Contests
  getContests: async (): Promise<Contest[]> => {
    const { data, error } = await supabase
      .from("contests")
      .select("*")
      .eq("is_demo", false)
      .eq("content_status", "publicado");
    if (error) throw error;
    const loaded = (data ?? []).map(mapContest).filter((c) => !/fict[ií]cio/i.test(c.name));
    // Keep the PC-AC objective available while the public contest catalog is being hydrated.
    if (!loaded.length) return PC_ACRE_CONTESTS;
    return loaded;
  },
  getContestById: async (id: string): Promise<Contest | undefined> => {
    const { data, error } = await supabase
      .from("contests")
      .select("*")
      .eq("id", id)
      .eq("is_demo", false)
      .maybeSingle();
    if (error) throw error;
    return data ? mapContest(data) : PC_ACRE_CONTESTS.find((contest) => contest.id === id);
  },
  setFocusedContest: async (id: string) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) throw new Error("Entre na sua conta para definir o concurso.");
    const { data, error } = await supabase
      .from("profiles")
      .update({ focused_contest_id: id })
      .eq("id", session.user.id)
      .select("id,focused_contest_id")
      .single();
    if (error) {
      if (!id.startsWith("pcac-")) throw error;
      try { localStorage.setItem(STORAGE_KEYS.FOCUSED_CONTEST, id); } catch { /* optional cache */ }
      return;
    }
    if (data?.id !== session.user.id || data?.focused_contest_id !== id)
      throw new Error("Não foi possível confirmar o concurso salvo na sua conta.");
    try {
      localStorage.setItem(STORAGE_KEYS.FOCUSED_CONTEST, id);
    } catch {
      /* The database is the source of truth; local cache is optional. */
    }
  },
  getFocusedContest: async (): Promise<Contest | undefined> => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) return undefined;
    const { data, error } = await supabase
      .from("profiles")
      .select("focused_contest_id")
      .eq("id", session.user.id)
      .single();
    if (error) throw error;
    if (data?.focused_contest_id) return MockService.getContestById(data.focused_contest_id);
    try {
      const cached = localStorage.getItem(STORAGE_KEYS.FOCUSED_CONTEST);
      return cached ? MockService.getContestById(cached) : undefined;
    } catch {
      return undefined;
    }
  },

  // Questions
  getQuestions: async (filters?: {
    disciplineId?: string;
    difficulty?: string;
  }): Promise<Question[]> => {
    try {
      let query = supabase.from("questions").select("*");

      if (filters?.disciplineId) {
        query = query.eq("discipline_id", filters.disciplineId);
      }
      if (filters?.difficulty) {
        query = query.eq("difficulty", filters.difficulty);
      }

      const { data, error } = await query;
      if (error || !data || data.length === 0) {
        let filtered = [...mockQuestions];
        if (filters?.disciplineId) {
          filtered = filtered.filter((q) => q.disciplineId === filters.disciplineId);
        }
        if (filters?.difficulty) {
          filtered = filtered.filter((q) => q.difficulty === filters.difficulty);
        }
        return filtered;
      }
      return data as unknown as Question[];
    } catch (e) {
      return mockQuestions;
    }
  },

  saveResponse: async (response: UserResponse) => {
    const responses = MockService.getUserResponses();
    responses.push(response);
    localStorage.setItem(STORAGE_KEYS.USER_RESPONSES, JSON.stringify(responses));

    // Check for achievements upon saving response
    if (responses.length === 10) {
      const achievements = await MockService.getAchievements();
      const first10 = achievements.find((a) => a.code === "FIRST_10");
      if (first10) {
        // Persist attainment locally to trigger real-time notification in layout
        const currentAttained =
          localStorage.getItem(userStorageKey("norte_user_achievements_attained")) || "[]";
        const attained = JSON.parse(currentAttained);
        if (!attained.includes("FIRST_10")) {
          attained.push("FIRST_10");
          localStorage.setItem(
            userStorageKey("norte_user_achievements_attained"),
            JSON.stringify(attained),
          );

          // Add to current achievements list if not already there
          const currentA = JSON.parse(
            localStorage.getItem(userStorageKey("norte_user_achievements")) || "[]",
          );
          if (!currentA.find((a: { code: string }) => a.code === "FIRST_10")) {
            currentA.push(first10);
            localStorage.setItem(
              userStorageKey("norte_user_achievements"),
              JSON.stringify(currentA),
            );
          }
        }
      }
    }

    // Tenta salvar no Supabase se o usuário estiver logado
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session) {
      await supabase.from("user_responses").insert({
        user_id: session.user.id,
        question_id: response.questionId,
        selected_option_id: response.selectedOptionId,
        is_correct: response.isCorrect,
        time_spent: response.timeSpent,
      });
    }
  },

  getUserResponses: (): UserResponse[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_RESPONSES);
    return stored ? JSON.parse(stored) : [];
  },

  // Stats and Syncing
  getPerformanceStats: async (): Promise<PerformanceStats> => {
    try {
      // Prioriza dados do Supabase se logado
      const {
        data: { session },
      } = await supabase.auth.getSession();
      let responses: UserResponse[] = [];

      if (session) {
        const { data, error } = await supabase
          .from("user_responses")
          .select("*")
          .eq("user_id", session.user.id);

        if (!error && data) {
          responses = data.map((r) => ({
            questionId: r.question_id,
            selectedOptionId: r.selected_option_id,
            isCorrect: r.is_correct,
            time_spent: r.time_spent, // API returns snake_case
            timeSpent: r.time_spent,
            createdAt: r.created_at,
          }));
        } else {
          responses = MockService.getUserResponses();
        }
      } else {
        responses = MockService.getUserResponses();
      }

      const correct = responses.filter((r) => r.isCorrect).length;
      const total = responses.length;

      const byDiscipline = mockDisciplines.map((d) => {
        const discResponses = responses.filter((r) => {
          const q = mockQuestions.find((question) => question.id === r.questionId);
          return q?.disciplineId === d.id;
        });
        return {
          disciplineId: d.id,
          total: discResponses.length,
          correct: discResponses.filter((r) => r.isCorrect).length,
        };
      });

      return {
        totalQuestions: total,
        correctAnswers: correct,
        timeSpent: responses.reduce((acc, r) => acc + (r.timeSpent || 0), 0),
        accuracyRate: total > 0 ? (correct / total) * 100 : 0,
        byDiscipline,
      };
    } catch (e) {
      const localResponses = MockService.getUserResponses();
      // ... same fallback logic if needed
      return {
        totalQuestions: 0,
        correctAnswers: 0,
        timeSpent: 0,
        accuracyRate: 0,
        byDiscipline: [],
      };
    }
  },

  // Utils
  clearProgress: () => {
    localStorage.removeItem(STORAGE_KEYS.USER_RESPONSES);
    localStorage.removeItem(STORAGE_KEYS.STUDY_PLAN);
  },

  resetDemo: () => {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("norte_") && key.endsWith(userStorageKey("").slice(0)))
        localStorage.removeItem(key);
    }
  },

  // Admin CRUD operations
  createContest: async (contest: Omit<Contest, "id">): Promise<Contest | null> => {
    try {
      const { data, error } = await supabase.from("contests").insert(contest).select().single();
      if (error) throw error;
      return data as unknown as Contest;
    } catch (e) {
      console.error("Error creating contest:", e);
      return null;
    }
  },

  updateContest: async (id: string, updates: Partial<Contest>): Promise<boolean> => {
    try {
      const { error } = await supabase.from("contests").update(updates).eq("id", id);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error("Error updating contest:", e);
      return false;
    }
  },

  deleteContest: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from("contests").delete().eq("id", id);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error("Error deleting contest:", e);
      return false;
    }
  },

  createQuestion: async (question: Omit<Question, "id">): Promise<Question | null> => {
    try {
      const { data, error } = await supabase.from("questions").insert(question).select().single();
      if (error) throw error;
      return data as unknown as Question;
    } catch (e) {
      console.error("Error creating question:", e);
      return null;
    }
  },

  updateQuestion: async (id: string, updates: Partial<Question>): Promise<boolean> => {
    try {
      const { error } = await supabase.from("questions").update(updates).eq("id", id);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error("Error updating question:", e);
      return false;
    }
  },

  deleteQuestion: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase.from("questions").delete().eq("id", id);
      if (error) throw error;
      return true;
    } catch (e) {
      console.error("Error deleting question:", e);
      return false;
    }
  },

  // Subscription Plans Management
  getSubscriptionPlans: async () => {
    try {
      const { data, error } = await supabase.from("subscription_plans").select("*");
      if (error || !data || data.length === 0) return null;
      return data;
    } catch (e) {
      return null;
    }
  },

  updateSubscriptionPlan: async (
    id: string,
    updates: Record<string, unknown>,
    adminId?: string,
  ) => {
    try {
      // 1. Get current state for audit log
      const { data: oldPlan } = await supabase
        .from("subscription_plans")
        .select("*")
        .eq("id", id)
        .single();

      // 2. Update the plan
      const { error } = await supabase.from("subscription_plans").update(updates).eq("id", id);
      if (error) throw error;

      // 3. Create audit log if we have the adminId
      if (adminId && oldPlan) {
        await supabase.from("admin_audit_logs").insert({
          admin_id: adminId,
          action: "UPDATE_PLAN",
          entity_type: "subscription_plan",
          entity_id: id,
          old_values: oldPlan,
          new_values: updates,
        });
      }

      return true;
    } catch (e) {
      console.error("Error updating plan:", e);
      return false;
    }
  },

  getAdminAuditLogs: async () => {
    try {
      const { data, error } = await supabase
        .from("admin_audit_logs")
        .select(
          `
          *,
          admin:profiles(full_name, email)
        `,
        )
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    } catch (e) {
      console.error("Error fetching audit logs:", e);
      return [];
    }
  },

  // Access Logging
  logAccessAttempt: async (
    featureKey: string,
    tier: string,
    wasBlocked: boolean,
    metadata: Record<string, unknown> = {},
  ) => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        await supabase.from("access_audit_logs").insert({
          user_id: session.user.id,
          feature_key: featureKey,
          tier,
          was_blocked: wasBlocked,
          metadata,
        });
      }
    } catch (e) {
      console.error("Error logging access attempt:", e);
    }
  },

  getAccessAuditLogs: async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return [];
      const { data, error } = await supabase
        .from("access_audit_logs")
        .select("*")
        .eq("user_id", session.user.id)
        .order("attempt_time", { ascending: false });
      if (error) throw error;
      return data;
    } catch (e) {
      console.error("Error fetching audit logs:", e);
      return [];
    }
  },

  // Onboarding
  getOnboardingStatus: async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        const { data, error } = await supabase
          .from("profiles")
          .select("onboarding_steps, onboarding_done")
          .eq("id", session.user.id)
          .single();
        if (!error && data) return data;
      }

      const local = localStorage.getItem(STORAGE_KEYS.ONBOARDING);
      return local
        ? JSON.parse(local)
        : {
            onboarding_steps: { contest: false, notebook: false, plan: false },
            onboarding_done: false,
          };
    } catch (e) {
      return {
        onboarding_steps: { contest: false, notebook: false, plan: false },
        onboarding_done: false,
      };
    }
  },

  updateOnboardingStatus: async (updates: {
    onboarding_steps?: Record<string, boolean>;
    onboarding_done?: boolean;
  }) => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        await supabase.from("profiles").update(updates).eq("id", session.user.id);
      }

      const current = await MockService.getOnboardingStatus();
      const next = { ...current, ...updates };
      localStorage.setItem(STORAGE_KEYS.ONBOARDING, JSON.stringify(next));
      return true;
    } catch (e) {
      return false;
    }
  },

  // Mock Exam Logic
  getMockExams: async () => {
    const stored = localStorage.getItem(userStorageKey("norte_mock_exams"));
    return stored ? JSON.parse(stored) : [];
  },

  saveMockExam: async (exam: {
    id: string;
    correct: number;
    total: number;
    duration: number;
    [key: string]: unknown;
  }) => {
    const exams = await MockService.getMockExams();
    const index = exams.findIndex((e: { id: string }) => e.id === exam.id);
    if (index >= 0) {
      exams[index] = exam;
    } else {
      exams.push(exam);
    }
    localStorage.setItem(userStorageKey("norte_mock_exams"), JSON.stringify(exams));

    // Achievement check: Perfect score
    if (exam.correct === exam.total) {
      const achievements = await MockService.getAchievements();
      const perfect = achievements.find((a) => a.code === "PERFECT_SCORE");
      if (perfect) {
        const currentAttained =
          localStorage.getItem(userStorageKey("norte_user_achievements_attained")) || "[]";
        const attained = JSON.parse(currentAttained);
        if (!attained.includes("PERFECT_SCORE")) {
          attained.push("PERFECT_SCORE");
          localStorage.setItem(
            userStorageKey("norte_user_achievements_attained"),
            JSON.stringify(attained),
          );

          const currentA = JSON.parse(
            localStorage.getItem(userStorageKey("norte_user_achievements")) || "[]",
          );
          if (!currentA.find((a: { code: string }) => a.code === "PERFECT_SCORE")) {
            currentA.push(perfect);
            localStorage.setItem(
              userStorageKey("norte_user_achievements"),
              JSON.stringify(currentA),
            );
          }
        }
      }
    }

    // Sincroniza com Supabase se logado
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session) {
      await supabase.from("mock_exam_results").insert({
        user_id: session.user.id,
        exam_id: exam.id,
        total_questions: exam.total,
        correct_answers: exam.correct,
        duration_seconds: exam.duration,
        finished_at: exam["finishedAt"],
      });
    }
  },

  // Syllabus Logic
  getSyllabusProgress: async (contestId: string) => {
    const stored = localStorage.getItem(userStorageKey(`norte_syllabus_${contestId}`));
    return stored ? JSON.parse(stored) : {};
  },

  updateSyllabusTopic: async (contestId: string, topicId: string, status: string) => {
    const progress = await MockService.getSyllabusProgress(contestId);
    progress[topicId] = status;
    localStorage.setItem(userStorageKey(`norte_syllabus_${contestId}`), JSON.stringify(progress));
  },

  // Goals Logic
  getStudyGoals: async () => {
    const stored = localStorage.getItem(userStorageKey("norte_study_goals"));
    return stored ? JSON.parse(stored) : [];
  },

  updateGoal: async (goalId: string, current: number) => {
    const goals = await MockService.getStudyGoals();
    const index = goals.findIndex((g: { id: string }) => g.id === goalId);
    if (index >= 0) {
      goals[index].current = current;
      localStorage.setItem(userStorageKey("norte_study_goals"), JSON.stringify(goals));
    }
  },

  // Gamification & Streaks
  getUserStreak: async (): Promise<UserStreak | null> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        const { data, error } = await supabase
          .from("user_streaks")
          .select("*")
          .eq("user_id", session.user.id)
          .single();
        if (!error && data) {
          return {
            currentStreak: data.current_streak,
            longestStreak: data.longest_streak,
            lastActivityDate: data.last_activity_date,
          };
        }
      }
      return { currentStreak: 0, longestStreak: 0, lastActivityDate: "" };
    } catch (e) {
      return null;
    }
  },

  /** Registra que o aluno entrou hoje para estudar (dia do Acre) e devolve a ofensiva real. */
  registerStudyVisit: async (): Promise<UserStreak | null> => {
    const { data, error } = await supabase.rpc("register_study_visit");
    const row = Array.isArray(data) ? data[0] : data;
    if (error || !row) return null;
    return {
      currentStreak: row.current_streak,
      longestStreak: row.longest_streak,
      lastActivityDate: row.last_activity_date,
    };
  },

  /** Concede no servidor as medalhas cuja meta foi atingida; devolve as novas. */
  awardAchievements: async (options?: { strict?: boolean }): Promise<Achievement[]> => {
    const { data, error } = await supabase.rpc("award_achievements");
    if (error && options?.strict) throw error;
    return (data as Achievement[] | null) ?? [];
  },

  getMedalProgress: async (): Promise<MedalProgress[]> => {
    const { data } = await supabase.rpc("medal_progress");
    return (data as MedalProgress[] | null) ?? [];
  },

  getAchievements: async (options?: { strict?: boolean }): Promise<Achievement[]> => {
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (session) {
        const { data, error } = await supabase
          .from("user_achievements")
          .select("*, achievement:achievements(*)")
          .eq("user_id", session.user.id)
          .order("attained_at", { ascending: true });
        if (error) throw error;
        return (data ?? []).map((a: { achievement: Achievement | null }) => a.achievement)
          .filter((a): a is Achievement => !!a?.id);
      }
      if (options?.strict) throw new Error("Sessão indisponível para consultar conquistas.");
      return [];
    } catch (error) {
      if (options?.strict) throw error;
      return [];
    }
  },

  // Ranking Panel with Anonymous Comparisons
  // Versioning and Audit for Teacher Comments
  getCommentHistory: async (questionId: string) => {
    try {
      const { data, error } = await supabase
        .from("comment_audit_logs")
        .select(
          `
          *,
          admin:profiles(full_name)
        `,
        )
        .eq("question_id", questionId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (e) {
      return [];
    }
  },

  // Audit Logs and Management
  getSubscriptionAuditLogs: async (userId?: string): Promise<SubscriptionAuditLog[]> => {
    try {
      let query = supabase
        .from("subscription_audit_logs")
        .select("*")
        .order("created_at", { ascending: false });

      if (userId) {
        query = query.eq("user_id", userId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as SubscriptionAuditLog[];
    } catch (e) {
      console.error("Error fetching audit logs:", e);
      return [];
    }
  },

  validateActivationCode: async (code: string): Promise<{ success: boolean; message: string }> => {
    if (!PAYMENTS_ENABLED) return { success: false, message: PAYMENTS_NOTICE };
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return { success: false, message: "Usuário não autenticado" };

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("activation_code, activation_attempts, activation_expires_at, is_activated")
        .eq("id", session.user.id)
        .single();

      if (error || !profile) return { success: false, message: "Perfil não encontrado" };
      if (profile.is_activated) return { success: false, message: "Assinatura já ativada" };

      const attempts = (profile.activation_attempts || 0) + 1;

      // Update attempts first
      await supabase
        .from("profiles")
        .update({ activation_attempts: attempts })
        .eq("id", session.user.id);

      if (attempts > 5) {
        return {
          success: false,
          message: "Número máximo de tentativas excedido. Entre em contato com o suporte.",
        };
      }

      if (profile.activation_expires_at && new Date(profile.activation_expires_at) < new Date()) {
        return { success: false, message: "Código expirado. Solicite um novo código." };
      }

      if (profile.activation_code !== code && code !== "TRIAL-2026") {
        return { success: false, message: `Código inválido. Tentativa ${attempts}/5` };
      }

      // Success!
      await supabase
        .from("profiles")
        .update({
          is_activated: true,
          subscription_tier: "plus", // Default for trial/activation
          activation_attempts: 0,
        })
        .eq("id", session.user.id);

      // Log the event
      await supabase.from("subscription_audit_logs").insert({
        user_id: session.user.id,
        event_type: "activation",
        old_tier: "free",
        new_tier: "plus",
        metadata: { code_used: code },
      });

      return { success: true, message: "Assinatura ativada com sucesso!" };
    } catch (e) {
      return { success: false, message: "Erro interno ao validar código" };
    }
  },

  resendActivationEmail: async (): Promise<boolean> => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return false;

      // Here we would call a server function or edge function to trigger email
      // For mock: just simulate success
      console.log("Resending activation email to", session.user.email);
      return true;
    } catch (e) {
      return false;
    }
  },

  // Admin User/Role Management
  listUsers: async (limit: number = 20): Promise<UserProfile[]> => {
    try {
      const { data: profiles, error: pError } = await supabase
        .from("profiles")
        .select("*")
        .limit(limit);

      if (pError) throw pError;

      const userIds = profiles.map((p) => p.id);
      const { data: roles, error: rError } = await supabase
        .from("user_roles")
        .select("*")
        .in("user_id", userIds);

      if (rError) throw rError;

      return profiles.map((p) => {
        const roleData = roles.find((r) => r.user_id === p.id);
        return {
          ...p,
          role: roleData?.role || "user",
          full_name: p.full_name || "Sem nome",
          name: p.full_name || "Sem nome",
        } as UserProfile;
      });
    } catch (e) {
      console.error("Error listing users:", e);
      return [];
    }
  },

  updateUserRole: async (
    userId: string,
    newRole: "admin" | "moderator" | "user",
  ): Promise<boolean> => {
    try {
      // Use the has_role architecture logic: update user_roles table
      const { error } = await supabase
        .from("user_roles")
        .upsert({ user_id: userId, role: newRole }, { onConflict: "user_id, role" });

      if (error) throw error;
      return true;
    } catch (e) {
      console.error("Error updating role:", e);
      return false;
    }
  },

  cancelSubscription: async (
    userId: string,
    reason: string,
    effectiveDate?: string,
  ): Promise<boolean> => {
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("subscription_tier, email")
        .eq("id", userId)
        .single();
      const oldTier = profile?.subscription_tier || "free";
      const date =
        effectiveDate || new Date(new Date().setDate(new Date().getDate() + 30)).toISOString();

      const { error } = await supabase
        .from("profiles")
        .update({
          subscription_tier: "free",
          is_activated: false,
          subscription_expires_at: date,
        })
        .eq("id", userId);

      if (error) throw error;

      await supabase.from("subscription_audit_logs").insert({
        user_id: userId,
        event_type: "cancellation",
        old_tier: oldTier,
        new_tier: "free",
        metadata: {
          source: "admin_panel",
          reason: reason,
          effective_date: date,
        },
      });

      return true;
    } catch (e) {
      console.error("Error cancelling subscription:", e);
      return false;
    }
  },

  reactivateSubscription: async (userId: string): Promise<boolean> => {
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("is_activated, subscription_tier")
        .eq("id", userId)
        .single();

      if (profile?.is_activated) return false;

      const { error } = await supabase
        .from("profiles")
        .update({
          is_activated: true,
          subscription_tier: "essential", // Reativa no plano base ou recupera anterior se persistido
        })
        .eq("id", userId);

      if (error) throw error;

      await supabase.from("subscription_audit_logs").insert({
        user_id: userId,
        event_type: "activation",
        old_tier: "free",
        new_tier: "essential",
        metadata: { source: "user_reactivation" },
      });

      return true;
    } catch (e) {
      console.error("Error reactivating subscription:", e);
      return false;
    }
  },

  exportSubscriptionLogsToCSV: async (userId?: string): Promise<string> => {
    const logs = await MockService.getSubscriptionAuditLogs(userId);
    if (logs.length === 0) return "";

    const headers = [
      "ID",
      "User ID",
      "Event",
      "Old Tier",
      "New Tier",
      "Reason",
      "Effective Date",
      "Created At",
    ];
    const rows = logs.map((log) => [
      log.id,
      log.user_id,
      log.event_type,
      log.old_tier || "N/A",
      log.new_tier,
      String(log.metadata?.["reason"] || "N/A"),
      typeof log.metadata?.["effective_date"] === "string"
        ? acreDate(log.metadata["effective_date"]).toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco" })
        : "Immediate",
      acreDate(log.created_at).toLocaleString("pt-BR", { timeZone: "America/Rio_Branco" }),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    return csvContent;
  },
};

export interface MedalProgress {
  code: string;
  name: string;
  description: string;
  target: number;
  current: number;
  earned: boolean;
}
