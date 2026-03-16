## Atualizar versão do installer

1. Executar `npm i -S las-update-installer@latest`
2. Atualizar o arquivo `CHANGELOG.md` com as modificações
3. Atualizar a `version` no arquivo `package.json`
4. Commitar e dar push no git
5. Executar `npm run publish:prod`

>>>
  **Importante**

  Necessário ter o arquivo `~/.m2/settings.xml` com o server `gemini` configurado
