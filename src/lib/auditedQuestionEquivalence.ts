// Equivalências auditadas no Supabase: mesmo concurso/cargo/ano/banca,
// enunciado (desconsiderando apenas o comando editorial), gabarito C/E,
// sem texto de apoio ou revisão contextual pendente. Equivalência textual
// não significa aprovação jurídica: as fontes em revisão permanecem em revisão.
// Não altera as chaves físicas, códigos públicos ou registros históricos.
import { questionIdentity } from "./questionIdentity";
import type { Question } from "./questionFormat";

const auditedPairs = [
  ["01234f3d-f4eb-4768-b727-e36557c47dc2", "b1480a5b-c0e4-4de6-9d59-2dd95b36f672", "C"],
  ["015dc960-c903-4899-a2c8-f49149978400", "5e0a5292-13b3-4780-b54e-fcf77f65ce6c", "E"],
  ["065822e0-e2cd-46bc-9fad-eba4e0c27c1b", "b0c95869-0f40-4c13-ae03-38745634983d", "E"],
  ["09a0885d-23ec-427f-b6e1-57e13958e0ca", "13b78081-24c4-418c-b7c7-dfbc096eec0f", "C"],
  ["0c01aae5-9816-43c2-a47f-7136e2ef0725", "07b658b8-5b37-48b4-a675-9249883df489", "E"],
  ["0f30984e-ef88-475f-ae5a-138acbeb4eb6", "1c998ae6-e4f0-4ada-86c0-5b9c4e327bf2", "C"],
  ["1517ed19-0ea2-4f2c-b5e0-1ba82df6ba50", "9867457a-00fb-47e5-b66d-d1d0ce670b3d", "C"],
  ["156996d6-90b4-473e-b68b-c12f946b1128", "60462947-3392-4877-8a5b-4b7ef1fb1338", "E"],
  ["16461b7b-d37d-4bd7-bac0-7be73985c496", "bf56c600-e599-42eb-996e-edb67d0e0336", "E"],
  ["1a2831ff-244a-424e-a339-f6d66a1ca78f", "005e4e24-dd83-4631-9bbc-f48929164b56", "E"],
  ["23d77b93-f370-41f9-a7b7-456f3cc7a448", "26bda3f6-ff8f-4303-8d20-93407877247d", "E"],
  ["25cbba54-a167-4dfb-af88-158bf05228f8", "da866183-ec62-442f-94ae-b5a84b8cc34f", "C"],
  ["2727b4b6-a531-46ee-a271-446614c69332", "14af4285-d4c7-44fa-8f3f-bf82e7c6beab", "E"],
  ["32bc050d-b946-4f5d-bbd5-eb48deb4d2de", "405e4a36-7a4f-4fa9-82e2-e3d2fb75585e", "E"],
  ["38f7fbbc-220e-4464-9664-afa0bf51fa9d", "2ed24271-17e7-4055-93fe-69b90fc0f99b", "C"],
  ["3ea1cb13-6cf0-48c9-9927-8c498f45cd92", "2d888980-72e6-4512-8586-551452f677ec", "C"],
  ["41d2b1f9-fb8c-4254-acde-6b8f1b895bdc", "4c03764e-222e-421f-bb66-562a67f380b9", "E"],
  ["4403eca6-2fe4-4d19-b0db-2a77ab2eb1ae", "a69c3430-6792-4b5c-884f-9d714d2c100d", "E"],
  ["499fc4d6-faf8-42e0-8d92-07314eb0de6f", "918ce3c0-2806-4eb6-a5cd-9c535d9680e2", "E"],
  ["4b669b85-24ce-4843-85c9-70790853a2b8", "a905d590-bb44-4ac1-a493-11bfc527d911", "C"],
  ["4e187f75-37dd-4413-ad83-fee1c32743b0", "5890976a-7d81-43db-9b57-4a2032005cdd", "E"],
  ["4e3f963b-e7ac-406f-a5f5-93d07da5db25", "53331b89-b80c-4fe4-a92e-9b0f0e2458d0", "E"],
  ["51eb942e-80db-4795-8962-544d43c68f05", "1693fa1b-62ef-4f7e-91f6-953790157621", "E"],
  ["59d190a4-48b8-4789-bc06-c9d8bc409c26", "67631aba-b876-46f7-af2d-80ebcedc231e", "E"],
  ["59dc157f-3ce8-4368-8d65-0620b8397803", "a439ac16-9d44-4fc6-8024-f11e0642e6b8", "E"],
  ["6b158d04-0923-4328-a58b-60d643d97381", "79cbff42-1731-4d27-8914-02d886f3a8c8", "E"],
  ["6b623c37-3c61-4c78-beaa-378a971207b9", "dc9b969f-0425-436f-ae2b-df31cddec1bd", "C"],
  ["6c00c2e7-2ba0-4e3f-883c-bb00c146ea4c", "9e15c244-f18d-4912-bcef-771288eccd2b", "C"],
  ["6cc53aff-5f80-4da7-ba10-93bcf8cc5f81", "be52767a-1f5f-4f79-b0a6-36f71e75a5d6", "E"],
  ["72978bd1-0132-49aa-97d0-573faf790656", "2bbd32ae-46e6-497a-b75e-a4678381da81", "C"],
  ["72f05df6-66dd-46f3-bf81-db970a40e4e6", "2ad2d531-52ee-4238-bb1c-4d60119caec6", "E"],
  ["75f16feb-5efa-47eb-9d7c-c4e1ae223276", "baf04dae-190b-4b2b-ab9c-55173074443c", "C"],
  ["7fcab472-7d81-4641-80f8-0efedfd3a371", "e93e438b-a14a-4e88-a643-3b9c2857885c", "E"],
  ["88f2048a-37f4-4923-bc74-43c30ada0a8a", "8f05fcb5-ba5c-41a7-98e8-385be0befe9b", "E"],
  ["94f909c7-5972-4ef9-8ea3-9419ffd725ff", "d27a481f-855c-4b94-8bf0-0f52612c8f94", "E"],
  ["96dab8ea-6304-4be6-a78a-9e16e96dbb15", "326eea6d-3a21-47e4-92c9-9098aeeba1ea", "C"],
  ["a01fbfb2-5979-46e1-9a19-d7ef1800bc5c", "2326a453-f7a8-4b23-8af3-eededb144799", "E"],
  ["a57a6c7b-9fbf-48b2-a8b5-c94fab6cb9fa", "836c335c-7a94-464c-96d1-1bfee021976a", "E"],
  ["a88ad31b-c37a-4e05-8fc1-8066d7232867", "362680fb-cbab-426b-902c-ed3827b9bb74", "C"],
  ["aa936178-61c6-4f17-8588-0faa7f066a3f", "98efebce-fa58-4f7f-91fd-33dbbbf3d2cf", "E"],
  ["ab4efe05-2b23-4b7d-aa11-9f4d5aaab03a", "be6efa13-1b2b-42eb-a48c-711078761676", "E"],
  ["ba31f05d-5617-435b-a858-8576a83c05ab", "dbc64d78-9db6-4e83-85bd-69aa591d1e0b", "E"],
  ["bd25bdb9-89a9-464c-97e9-c97da927dd8c", "6dc0d65e-c00e-4124-ab1f-0264e1f48682", "C"],
  ["c6496ba1-6e0f-438b-a593-a47f72d7975f", "2eab2a2f-9681-4c54-8cac-7e7fe6693028", "E"],
  ["c6cc61e8-4476-4be0-a930-06e624189df0", "ee09b157-7db0-4b76-955b-a2fef83441dd", "C"],
  ["c9df0de9-2ce6-4361-b85b-dedd43a263b6", "c8c8818d-b014-4b31-9b0e-3ff18246f0f6", "E"],
  ["d0b8071f-e7ea-41f5-a6bc-0a8f2a3e7a21", "58ab5bb2-74ac-4547-b0d0-a2d62aae5dc1", "E"],
  ["dc21ad93-c76f-4cc3-8aa0-34a36cbe3724", "a8b7716f-b43b-4b9b-8665-52c99fe9cf21", "E"],
  ["e258dca5-4e88-454e-9b89-c197a1b195d1", "4fb0dbd6-7f10-4130-b578-d286d69a1e55", "E"],
  ["e9b1cd38-3980-47ef-823e-b2b7ba395bfd", "84d35eee-9d32-4de0-b930-864236657037", "C"],
  ["efb462a0-851d-4135-bdaa-bda0aed1ab80", "f76aceb5-64aa-4506-8a02-01a0191c3d00", "E"],
  ["efc14af5-6a8f-42b8-8caf-e595a189bf1c", "693adc5b-5101-438a-8819-7af38a2813f6", "E"],
  ["f12b8a0c-32c5-4d31-8a2d-a2063ddee7c5", "46b8e8ca-933e-4619-b5d4-e121ba6557e2", "C"],
  ["f6b30f1c-b0b8-4d0b-b18e-2b80ffba55e9", "638faf43-a9ea-4c88-b2fe-01e40d500d9a", "C"],
  ["fdd15a6f-87db-497a-92e9-501f68080b65", "713f23ff-b519-4efa-af66-eeaa383f8437", "C"],
  ["fff47bf4-ec3c-46d2-b4b5-229f929f3e77", "60ef3e03-4ec5-4fe7-9d41-623d4480e5b3", "E"],
  ["73315276-3822-4f41-bca4-f7241b5c0323", "732535d4-609e-4547-9496-d7ba0ed3077b", "C"],
  ["794e17f9-8253-487e-bba9-4cddcea41776", "27a45562-a7a2-4b1d-a254-03fcf806d664", "E"],
  ["7249e32e-df04-4071-b0b4-ad260611b878", "482ca5c3-03be-485b-a048-f07e9006ada8", "E"],
  ["74347a8a-dc1c-4af7-bea8-106130ef049d", "80fc8a88-0513-4cff-9cf7-11dd54122f4d", "C"],
  ["74893e3a-3661-407b-ba61-6810f22d71f4", "239fadd7-f395-4e03-a5d9-fde9886e1a9b", "C"],
  ["f0aa3eb7-cfd0-470b-9253-e14f933f055b", "469f858c-6d6c-4e0b-9005-daea96dcb6d6", "C"],
  ["5991d7b9-d12e-4ce1-9a38-7daeb0fa42fb", "11f2ab8e-5c72-4703-a133-1bafe740b61e", "E"],
  ["c967c3a5-bed4-4a90-a15b-596bfd39150f", "527f5793-2f45-4cb3-819a-63efa5579fb1", "C"],
  ["0d70a6e9-f502-4a4c-a7d1-f0e6e0b8273e", "1a15a8c7-c8f8-40c5-895b-816bf4f9e0a3", "C"],
  ["a8d71428-7054-4116-b8ad-60f62c9e409c", "eb78b1b8-f9c4-407f-a55a-68506edf2260", "C"],
  ["be62d5c0-fd0c-4847-9158-75682b3fdcc6", "3a984b64-66c7-4b5b-b8e6-1f55e00ec119", "E"],
  ["dd4a2ab2-127f-4c39-b01a-f8821295aa43", "66c76832-9365-4368-b85d-648296b078ce", "E"],
  ["e7d4f38e-798a-401d-90d8-11ed09a55731", "ecebf843-27d8-4171-ad7e-a637d51c742e", "E"],
  ["12a35b5e-dc0b-4427-8db9-1c3ee9adf010", "ad3b20aa-8956-4d2b-b9b3-b54094681be5", "C"],
  ["de3360e2-eb30-49eb-8e8a-8bc51b8108ee", "5526b95d-2bec-498e-b4e4-ab8039db926c", "C"],
  ["99a633db-99f9-4e2b-b4d0-4e9a0224c9ed", "88f5e6d3-bd42-4db6-84c4-e680acb286b8", "C"],
  ["b533974a-5733-4192-8b28-932d4f657dca", "d726e428-cfd2-4dbb-bd66-847513d51b0d", "C"],
  ["7899725a-a885-4e5d-b8c7-2d6563f51a59", "171c1ec8-93f1-49c1-abb0-9b25f7a9f3cb", "C"],
  ["0bdc000f-6f33-4677-827f-655186337289", "471e88ab-275a-4da4-8ba2-1156a2a7f4a6", "E"],
  ["6e03ba2b-da64-4e5f-9269-10059c69ea12", "62a69ab1-cc96-4c59-8b1c-97c09800be14", "E"],
  ["81b6e85c-a035-4015-b0fe-09b69baf372c", "71e82819-a807-4885-ab69-59b93ae8d41b", "E"],
  ["0723e33d-d0bf-4bb9-9e07-240158c15632", "e276358a-4699-420c-bdbe-d564fb668df4", "C"],
  ["cca10d46-e9c1-4906-905d-60b8b67842a1", "94aad8f4-ee68-4eab-bc29-56e31cd379f0", "E"],
  ["78113cf8-fd6b-4199-93fb-f16ac2d3efe4", "e1b272c6-b47b-4a0c-9392-44ac6824a7a2", "C"],
  ["f4c3b844-1ed1-45cc-b6d7-a74caf7f6910", "f658f756-c00e-435d-9641-c3c585c7eb45", "C"],
  ["72070e67-8eb6-48f9-b259-025e4e7c9218", "e73e59d4-248e-42c1-b2a8-df1c272386a5", "C"],
  ["22137d66-3533-4f6b-ac63-f205caf25411", "d7749039-5213-4e55-bd52-946be35a9630", "C"],
  ["f7525d1f-8daa-4cb6-ab70-c8267caf596b", "f040d2d1-541b-468e-a8ce-ca7b100989b6", "E"],
  ["33d24cca-ee24-4522-a23f-333c4c563fe9", "90bfbbbf-bc1c-4287-b795-328717979c46", "C"],
  ["d1a347ba-f5f8-494d-8fd8-fd14e87303f0", "386dcdfa-2546-4875-ab06-cd0e32ef2d15", "C"],
  ["1b17b069-d511-47fd-b6e3-eb1e7e1c5852", "1f3efb46-5873-4701-b2ba-0445ebf52873", "E"],
  ["199689c6-5f96-4b0a-a03b-8cd03b2bcccf", "3a99b6e5-4265-47aa-ad08-ee248eb4964b", "C"],
  ["bd23c57f-9f71-4796-a46f-46e4a888b408", "f4005a58-5519-40c6-b873-aeaf6252ac65", "C"],
] as const;
const groups = new Map<string, { canonical: string; answer: string }>();
for (const [curated, official, answer] of auditedPairs) {
  const canonical = "official_exam_questions:" + official;
  const group = { canonical, answer };
  groups.set("curated_question_catalog:" + curated, group);
  groups.set(canonical, group);
}

export function auditedCanonicalRef(ref: string, answer?: string): string {
  const group = groups.get(ref);
  return group && (answer === undefined || answer === group.answer) ? group.canonical : ref;
}

export function auditedQuestionKey(q: Pick<Question, "id" | "source" | "table" | "answer">): string {
  return auditedCanonicalRef(questionIdentity(q), q.answer);
}

/** Remove a repetição apenas dentro do recorte elegível; preserva o cadastro
 * de curadoria se o original estiver fora dos filtros ou indisponível. */
export function dedupeAuditedEquivalents<T>(items: readonly T[], refOf: (item: T) => string, answerOf: (item: T) => string | undefined): T[] {
  const unique = new Map<string, T>();
  for (const item of items) {
    const ref = refOf(item);
    const answer = answerOf(item);
    const canonical = answer ? auditedCanonicalRef(ref, answer) : ref;
    // If an official answer was changed, never merge with its old alias.
    const key = answer ? canonical + "|" + answer : ref;
    if (!unique.has(key) || canonical === ref) unique.set(key, item);
  }
  return [...unique.values()];
}

export const dedupeAuditedQuestions = <T extends Pick<Question, "id" | "source" | "table" | "answer">>(items: readonly T[]) =>
  dedupeAuditedEquivalents(items, questionIdentity, q => q.answer);

/** Propaga respostas somente às equivalências auditadas. Não sobrescreve
 * nenhum resultado existente e não modifica o histórico físico no banco. */
export function expandAuditedAnswers<V>(answers: ReadonlyMap<string, V>): Map<string, V> {
  const result = new Map(answers);
  for (const [curated, official] of auditedPairs) {
    const a = "curated_question_catalog:" + curated;
    const b = "official_exam_questions:" + official;
    if (result.has(a) && !result.has(b)) result.set(b, result.get(a)!);
    if (result.has(b) && !result.has(a)) result.set(a, result.get(b)!);
  }
  return result;
}
