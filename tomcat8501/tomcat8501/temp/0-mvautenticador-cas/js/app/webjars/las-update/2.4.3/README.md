# LAS-UPDATE

O `las-update` é o projeto base do **Local Access Server (LAS)**, ele é utilizado
para gerênciar a dependência de módulos.

## Instalação

O `las-update` oferece suporte tanto para *java projects* quanto *node projects*

### Node projects
Caso utilize o `npm` como *dependency manager*:  
```bash
npm install las-update 
```

### Java projects
Adicione ao seu `pom.xml`:
```xml
<dependency>
  <groupId>br.com.mv.webjars</groupId>
  <artifactId>las-update</artifactId>
  <version>${las-update.version}</version>
</dependency>
```
