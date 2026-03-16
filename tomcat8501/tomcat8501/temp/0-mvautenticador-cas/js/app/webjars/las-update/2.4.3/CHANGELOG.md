# Changelog

## [2.4.1] - 2018-05-24
- Apenas republica a versão anterior

## [2.4.0] - 2018-05-24
### Changes
- Versão de `las-update-installer` atualizada para `2.2.6`;
  - Corrige um problema de instalação onde a variável ambiênte da conta de usuário não era atualizada no windows
- Passou a permitir que uma versão antiga de `las-update-installer` seja executada quando houver um erro na atualização.
### Bugfix
- Corrigido problema que impossiblitava a utilização do LAS no IE10;
- Deixa de entrar em loop durante a atualização do las.
### Breaking Changes
- Interface de `IAlertMethods::error` foi modificada.

## [2.3.3] - 2018-04-05
### Changes
- Versão de `las-update-installer` atualizada para `2.2.5`;
  - Corrigido problema de multiplas instancias simultaneas

## [2.3.2] - 2017-11-28
### Changes
- Versão de `las-update-installer` atualizada para `2.2.4`;
- Adicionado `DEVELOPMENT.md`

## [2.3.1] - 2017-11-28
### Changes
- Versão de `las-update-installer` atualizada para `2.2.3`;

## [2.3.0] - 2017-11-03
### Breaking Changes
- Deixou de incorporar `reflect-metadata`;

## [2.2.4] - 2017-06-18
### Breaking Changes
- `DefaultTemplate` renomeado para `HiddenReporter`;
- Passou a exportar `HiddenReporter`;

## [2.2.3] - 2017-06-18
### Changes
- Passou a informar o *search param* `version` que contêm a versão do sistema;
- Passou a utilizar o `las-update-installer-2.2.2`:
  - Adicionado headers de **no-cache**

## [2.2.2] - 2017-06-12
### Changes
- Passou a utilizar o `las-update-installer-2.2.1`:
  - Deixou de utilizar a pasta `temp`
  - Passou apagar corretamente, em todos os casos, a variável ambiênte do *custom protocol*

## [2.2.1] - 2017-06-09
### Bugfix
- Voltou a funcionar no `requirejs`

## [2.2.0] - 2017-06-08
### Features
- Passou a atualizar automaticamente o `las-update-installer`.
- Passou a fazer o scan 3x

## [2.0.7] - 2017-03-07
### Changes
- Passou a identificar corretamente o idioma do usuário

## [2.0.3] - 2016-11-28
### Changed
- Default language has changed to pt-BR

## [2.0.2] - 2016-11-25
### Changed
- Added delay between ochestration scan

## [2.0.1] - 2016-11-25
### Added
- Added support to i18n
