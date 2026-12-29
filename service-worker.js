// Nome do cache
const CACHE_NAME = "conecta-cell-v1";

// Arquivos que serão armazenados
const ARQUIVOS = [
    "./",
    "./index.html",
    "./css/estilo.css",
    "./js/script.js",
    "./manifest.json",
    "./icone-192.png",
    "./icone-512.png",
    "./imagens/logo.png",
    "./imagens/banner.jpg",
    "./imagens/tela.jpg",
    "./imagens/bateria.jpg",
    "./imagens/conector.jpg",
    "./imagens/software.jpg",
    "./imagens/equipe.jpg"
];


// INSTALAÇÃO
self.addEventListener("install", function(evento) {

    evento.waitUntil(

        caches.open(CACHE_NAME)
            .then(function(cache) {
                return cache.addAll(ARQUIVOS);
            })

    );

});


// ATIVAÇÃO
self.addEventListener("activate", function(evento) {

    evento.waitUntil(

        caches.keys().then(function(nomes) {
            return Promise.all(
                nomes

                    .filter(function(nome) {
                        return nome !== CACHE_NAME;
                    })

                    .map(function(nome) {
                        return caches.delete(nome);
                    })

            );

        })

    );

});


// INTERCEPTAÇÃO DAS REQUISIÇÕES
self.addEventListener("fetch", function(evento) {

    if (
        evento.request.method !== "GET" ||
        new URL(evento.request.url).origin !== self.location.origin
    ) {
        return;
    }

    evento.respondWith(
        caches.match(evento.request)
            .then(function(resposta) {

                if (resposta) {
                    return resposta;
                }

                return fetch(evento.request);

            })
    );
});