# Basic Authentication

Essa é uma implementação simples da chamada `Basic Authentication`, descrita no [RFC 7617](https://www.rfc-editor.org/rfc/rfc7617.html). A autenticação básica utiliza um nome de usuário e senha codificados em Base64 para validar o acesso aos recursos protegidos.

Basicamente, a autenticação funciona da seguinte maneira:

1. O cliente envia uma solicitação HTTP para o servidor, incluindo um cabeçalho `Authorization` com o valor `Basic <credentials>`, onde `<credentials>` é a combinação do nome de usuário e senha codificados em Base64.
2. O servidor decodifica o valor do cabeçalho `Authorization`, extrai o nome de usuário e senha, e verifica se as credenciais são válidas.
3. Se as credenciais forem válidas, o servidor concede acesso ao recurso solicitado. Caso contrário, o servidor retorna uma resposta de erro (geralmente `401 Unauthorized`) com um cabeçalho `WWW-Authenticate` solicitando que o cliente forneça credenciais válidas.
4. O browser ou cliente HTTP automaticamente solicita ao usuário que insira o nome de usuário e senha através de um prompt de autenticação, e então repete a solicitação com as credenciais fornecidas codificadas em Base64 no cabeçalho `Authorization`.
