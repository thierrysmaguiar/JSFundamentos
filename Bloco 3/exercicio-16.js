// **16. Status HTTP.**
// Leia um código e exiba o significado: 200, 201, 301, 400, 401, 403, 404, 500.
//  No `default`, use `if` para dizer só a categoria (2xx sucesso, 4xx erro do cliente, 5xx erro do servidor).

let codigo_HTTP = Number(prompt("Qual o código do HTTP?"))

    switch (codigo_HTTP) {
        case 200:
            console.log(" 200 (OK): A requisição deu certo e o servidor retornou os dados esperados.");
            
            break;
        case 201:
            console.log("201 (Created): A requisição deu certo e criou um novo recurso no servidor, comum em chamadas POST de APIs.");
        
            break;
        case 301:
            console.log("301 (Moved Permanently): O recurso mudou de endereço de forma definitiva para uma nova URL.");
            
            break;
        case 400:
            console.log("400 (Bad Request): O servidor não entendeu a requisição por erro de sintaxe ou formato inválido (como um JSON malformado).");

            break;
        case 403:
            console.log("403 (Forbidden): O servidor entendeu o pedido, mas bloqueou o acesso por falta de permissão.");
            
            break;
        case 404:
            console.log("404 (Not Found): O recurso ou página solicitada não existe no servidor.");

            break;
        case 500:
            console.log("500 (Internal Server Error): Ocorreu uma falha inesperada no próprio servidor ao tentar processar o pedido.");            
        
            break;
        default:

            if (codigo_HTTP >= 200 && codigo_HTTP <= 299) {

                console.log("2xx sucesso");

            } else if (codigo_HTTP >= 400 && codigo_HTTP <= 499) {
                
                console.log("4xx erro do cliente");

            } else if (codigo_HTTP >= 500 && codigo_HTTP <= 599) {

                console.log("5xx erro do servidor");

            }
            break;
        }