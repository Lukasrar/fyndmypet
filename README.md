# fyndmypet frontend

Frontend do fyndmypet, construído com React, TypeScript, Vite e Tailwind CSS.

## Desenvolvimento

```sh
npm install
cp .env.example .env
npm run dev
```

Configure `VITE_API_BASE_URL` no `.env` para apontar ao backend. O cliente HTTP
fica em `src/lib/api.ts` e as chamadas de pets em `src/lib/pets.ts`.

## Funcionalidades

- Cadastro, login e recuperação de senha.
- Cadastro de pets com foto, edição e arquivamento.
- QR code por pet, que pode ser revogado e gerado de novo.
- Página pública do QR code, com contato por WhatsApp e localização opcional.
- Marcar e desmarcar pet como perdido, e lista pública de pets perdidos.
- Histórico de leituras do QR code, com mapa.

A página de adoção ainda é só um aviso, sem funcionalidade.

## Idiomas

A interface oferece português e inglês. O idioma inicial segue o idioma do
navegador: português quando ele estiver configurado em português e inglês nos
demais casos. Use o seletor no cabeçalho para trocar o idioma durante a sessão.
Adicione novas mensagens aos catálogos em `src/i18n.tsx` e acesse-as com
`useI18n`; mantenha atributos e rótulos de acessibilidade em inglês.

## Build

```sh
npm run build
```