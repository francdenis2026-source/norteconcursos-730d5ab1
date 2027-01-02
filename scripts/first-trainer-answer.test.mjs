import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

test("first trainer answer is shared and never inserted twice", async () => {
  const db = new PGlite();
  try {
    await db.exec(`
      create role anon; create role authenticated; create schema auth;
      create function auth.uid() returns uuid language sql stable as
        $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
      create table public.question_bank(id uuid, user_id uuid);
      create table public.question_first_answers(
        user_id uuid, question_table text, question_id uuid, selected_answer text,
        is_correct boolean, answered_at timestamptz default now()
      );
      create table public.question_training_responses(
        id uuid, user_id uuid, question_id uuid, question_source text, question_table text,
        selected_answer text, official_answer text, is_correct boolean, asked_for_help boolean,
        response_seconds integer, contest_name text, subject text, topic text
      );
      create function public.question_origin_candidates(text, uuid)
        returns table(question_table text, official_answer text) language sql as
        $$ select 'board_exam_questions'::text, 'B'::text where $1='official' $$;
      create function public.question_equivalent_ids(text, uuid) returns uuid[]
        language sql as $$ select array[$2] $$;
    `);
    await db.exec(await readFile(new URL("../supabase/migrations/20270102000200_first_trainer_answer_once.sql", import.meta.url), "utf8"));
    const user = "11111111-1111-1111-1111-111111111111";
    const question = "22222222-2222-2222-2222-222222222222";
    await assert.rejects(db.query("select save_first_trainer_answer($1, $2, $3, $4, $5)", [
      "33333333-3333-3333-3333-333333333333", "board_exam_questions", "official", question, "A",
    ]));
    await db.query("select set_config('test.uid', $1, false)", [user]);
    // O gatilho real reserva question_first_answers; o teste reproduz essa reserva.
    await db.exec(`create function public.test_reserve() returns trigger language plpgsql as $$
      begin
        insert into public.question_first_answers(user_id,question_table,question_id,selected_answer,is_correct)
        values(new.user_id,new.question_table,new.question_id,new.selected_answer,new.is_correct);
        return new;
      end $$;
      create trigger test_reserve after insert on public.question_training_responses
        for each row execute function public.test_reserve();`);
    const save = async (id, letter) => (await db.query(
      "select save_first_trainer_answer($1,$2,$3,$4,$5) as result",
      [id, "board_exam_questions", "official", question, letter],
    )).rows[0].result;
    const first = await save("33333333-3333-3333-3333-333333333333", "A");
    const again = await save("44444444-4444-4444-4444-444444444444", "B");
    assert.deepEqual(first, { selected: "A", isCorrect: false, previous: false });
    assert.deepEqual(again, { selected: "A", isCorrect: false, previous: true });
    assert.equal((await db.query("select count(*)::int as n from question_training_responses")).rows[0].n, 1);
  } finally { await db.close(); }
});
