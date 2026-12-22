/** Substitutos leves de componentes da biblioteca, para renderizar o conteúdo sem navegador.
 *  Um lugar só: quando um componente ganha uma dependência visual nova, os testes não ficam para trás. */
export const glossaryStub = {
  GlossaryText: ({ text }) => text,
  GlossaryScopeProvider: ({ children }) => children,
};
export const signatureStub = { MaterialSignature: () => null };
