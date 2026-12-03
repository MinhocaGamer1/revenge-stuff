
import { findByProps } from "@vendetta/metro";
import { instead } from "@vendetta/patcher";
import { registerCommand } from "@vendetta/commands";

const patches = [];

const phrases = {
    "eu gosto de você": "n-não é como se eu gostasse de você",
    "eu te amo": "n-não é como se eu te amasse",
    "senti sua falta": "n-não é como se eu tivesse sentido sua falta",
    "estou com saudades": "n-não é como se eu estivesse com saudades",
    "gosto de você": "e-eu gosto de você... talvez",
    "gosto de ti": "e-eu gosto de ti... talvez",
    "você é legal": "v-você até que é legal",
    "voce e legal": "v-você até que é legal",
    "muito obrigado": "n-não precisava agradecer tanto",
    "muito obrigada": "n-não precisava agradecer tanto",
    "obrigado": "n-não precisa agradecer",
    "obrigada": "n-não precisa agradecer",
    "bom dia": "b-bom dia! Hmph!",
    "boa noite": "b-boa noite! Não que eu me importe!",
    "boa tarde": "b-boa tarde!",
    "tudo bem": "t-tá tudo bem... eu acho",
    "como você está": "c-como você está?! Não que eu queira saber!",
    "como voce esta": "c-como você está?! Não que eu queira saber!",
    "não sei": "c-como eu vou saber?!",
    "nao sei": "c-como eu vou saber?!",
    "não me importo": "n-não que eu me importe!",
    "nao me importo": "n-não que eu me importe!",
    "vai embora": "s-sai daqui! Baka!",
    "me deixa em paz": "m-me deixa em paz! Hmph!",
    "fica aqui": "f-fica aqui... se quiser, claro!",
    "vem aqui": "v-vem aqui! Não me faça repetir!",
    "estou brincando": "e-eu só estava brincando! Baka!",
    "estou falando sério": "e-eu estou falando sério!",
    "até amanhã": "a-até amanhã! Não que eu esteja esperando!",
    "eu não ligo": "n-não é como se eu ligasse!",
    "eu nao ligo": "n-não é como se eu ligasse!"
};

const dictionary = {
    "oi": "o-oi",
    "olá": "o-olá",
    "ola": "o-olá",
    "eae": "e-eba... digo, eae!",
    "opa": "o-opa!",
    "hey": "h-hey!",
    "tchau": "t-tchau!",
    "até": "a-até!",
    "valeu": "v-valeu!",
    "obg": "o-obrigada!",
    "vlw": "v-valeu!",
    "sim": "s-sim!",
    "não": "n-não!",
    "nao": "n-não!",
    "talvez": "t-talvez...",
    "claro": "c-claro!",
    "okay": "t-tá bom!",
    "ok": "t-tá bom!",
    "beleza": "b-beleza!",
    "legal": "l-legal...",
    "fofo": "f-fofo...",
    "fofa": "f-fofa...",
    "bonito": "b-bonito...",
    "bonita": "b-bonita...",
    "lindo": "l-lindo...",
    "linda": "l-linda...",
    "engraçado": "e-engraçado...",
    "engracado": "e-engraçado...",
    "inteligente": "i-inteligente...",
    "amigo": "a-amigo!",
    "amiga": "a-amiga!",
    "amigos": "a-amigos!",
    "amor": "a-amor...",
    "querido": "q-querido...",
    "querida": "q-querida...",
    "idiota": "i-idiota!",
    "burro": "b-baka!",
    "burra": "b-baka!",
    "baka": "b-baka!",
    "estúpido": "b-baka!",
    "estupido": "b-baka!",
    "chato": "c-chato!",
    "chata": "c-chata!",
    "amo": "a-amo... quer dizer, gosto!",
    "adoro": "a-adoro... talvez!",
    "gosto": "g-gosto...",
    "odeio": "o-odeio!",
    "quero": "q-quero!",
    "preciso": "p-preciso!",
    "saudades": "s-saudades...",
    "obrigado": "o-obrigado!",
    "obrigada": "o-obrigada!",
    "desculpa": "d-desculpa!",
    "perdão": "p-perdão!",
    "perdao": "p-perdão!",
    "porfavor": "p-por favor!",
    "favor": "f-favor!",
    "ajuda": "a-ajuda!",
    "ajudar": "a-ajudar!",
    "quero": "q-quero!",
    "medo": "m-medo...",
    "feliz": "f-feliz!",
    "triste": "t-triste...",
    "bravo": "b-bravo!",
    "brava": "b-brava!",
    "sério": "s-sério?!",
    "serio": "s-sério?!",
    "verdade": "v-verdade!",
    "mentira": "m-mentira!",
    "nossa": "n-nossa!",
    "caramba": "c-caramba!",
    "droga": "d-droga!",
    "aff": "a-aff!",
    "hm": "h-hmph!",
    "hmm": "h-hmmm...",
    "kkk": "k-k-k...",
    "kkkk": "k-kkkk...",
    "haha": "h-haha!",
    "hahaha": "h-hahaha!",
    "lol": "l-lol...",
    "mds": "m-meu deus!",
    "mano": "m-mano!",
    "cara": "c-cara!",
    "ué": "u-ué?!",
    "ue": "u-ué?!",
    "porque": "p-porque?!",
    "porquê": "p-por quê?!",
    "quê": "q-quê?!",
    "que": "q-que?!",
    "quem": "q-quem?!",
    "onde": "o-onde?!",
    "quando": "q-quando?!",
    "como": "c-como?!",
    "pare": "p-pare!",
    "para": "p-para!",
    "parece": "p-parece...",
    "vem": "v-vem!",
    "fica": "f-fica!",
    "sai": "s-sai!",
    "calma": "c-calma!",
    "espera": "e-espera!",
    "pronto": "p-pronto!",
    "acabou": "a-acabou!",
    "entendi": "e-entendi!",
    "entendo": "e-entendo!",
    "acho": "a-acho...",
    "talvez": "t-talvez...",
    "realmente": "r-realmente...",
    "sempre": "s-sempre!",
    "nunca": "n-nunca!",
    "agora": "a-agora!",
    "depois": "d-depois!",
    "hoje": "h-hoje!",
    "amanhã": "a-amanhã!",
    "amanha": "a-amanhã!"
};

const prefixes = [
    "N-não é como se eu me importasse, mas ",
    "B-baka! ",
    "H-hmph! ",
    "E-ei! ",
    "Q-quem disse que eu queria falar com você?! ",
    "N-não entenda errado! ",
    "A-ah, escuta aqui! ",
    "I-isso não significa nada! ",
    "N-não que eu esteja preocupada, mas ",
    "P-por acaso eu pedi sua opinião?! "
];

const suffixes = [
    " B-baka!",
    " Hmph! 💢",
    " N-não que eu me importe!",
    " Não entenda errado!",
    " ...B-bobo!",
    " 💢",
    " I-idiota!",
    " N-não é nada demais!",
    " ...Hmph!",
    " Só pra você saber!"
];

function preserveCase(original, replacement) {
    if (original === original.toUpperCase()) {
        return replacement.toUpperCase();
    }

    if (
        original[0] &&
        original[0] === original[0].toUpperCase()
    ) {
        return replacement[0].toUpperCase() + replacement.slice(1);
    }

    return replacement;
}

function localTsunderify(text) {
    if (!text || !text.trim()) return text;

    let result = text;
    const placeholders = [];

    // Primeiro transforma frases completas.
    const sortedPhrases = Object.keys(phrases)
        .sort((a, b) => b.length - a.length);

    for (const phrase of sortedPhrases) {
        const escaped = phrase.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const regex = new RegExp(
            `(^|[^A-Za-zÀ-ÿ0-9_])${escaped}(?=$|[^A-Za-zÀ-ÿ0-9_])`,
            "gi"
        );

        result = result.replace(regex, (match, before) => {
            const original = match.slice(before.length);
            const replacement = preserveCase(
                original,
                phrases[phrase]
            );

            const placeholder = `__TSUNDERE_${placeholders.length}__`;
            placeholders.push({
                placeholder,
                replacement
            });

            return before + placeholder;
        });
    }

    // Depois transforma palavras individuais.
    result = result.replace(
        /[A-Za-zÀ-ÿ]+/g,
        match => {
            const replacement = dictionary[match.toLowerCase()];
            if (!replacement) return match;

            return preserveCase(match, replacement);
        }
    );

    // Restaura as frases transformadas.
    for (const item of placeholders) {
        result = result.replace(
            item.placeholder,
            item.replacement
        );
    }

    // Expressões tsundere aleatórias.
    if (Math.random() < 0.35) {
        const prefix = prefixes[
            Math.floor(Math.random() * prefixes.length)
        ];

        result = prefix + result;
    }

    if (Math.random() < 0.45) {
        const suffix = suffixes[
            Math.floor(Math.random() * suffixes.length)
        ];

        result = result.replace(/[.!?]+$/, "") + suffix;
    }

    return result;
}

export default {
    onLoad() {
        const Messages = findByProps(
            "sendMessage",
            "receiveMessage"
        );

        if (!Messages?.sendMessage) return;

        patches.push(
            instead("sendMessage", Messages, function(args, orig) {
                if (
                    !args[1] ||
                    args[1]._tsunderify_skip ||
                    args[1]._command_output
                ) {
                    return orig.apply(this, args);
                }

                const text = args[1]?.content;

                if (!text || !text.trim()) {
                    return orig.apply(this, args);
                }

                args[1].content = localTsunderify(text);

                return orig.apply(this, args);
            })
        );

        patches.push(
            registerCommand({
                name: "tsunderify",
                displayName: "tsunderify",
                description: "Transforma uma mensagem em estilo tsundere!",
                displayDescription: "Transforma uma mensagem em estilo tsundere!",
                applicationId: "-1",
                inputType: 1,
                type: 1,
                options: [
                    {
                        name: "mensagem",
                        displayName: "mensagem",
                        description: "A mensagem para transformar",
                        displayDescription: "A mensagem para transformar",
                        required: true,
                        type: 3
                    }
                ],

                execute(args, ctx) {
                    const messageArg = args.find(
                        a => a.name === "mensagem"
                    );

                    const text = messageArg?.value;

                    if (!text) {
                        return {
                            content: "Q-quer que eu transforme o quê?! B-baka! 💢"
                        };
                    }

                    const transformed = localTsunderify(text);

                    const Msgs = findByProps(
                        "sendMessage",
                        "receiveMessage"
                    );

                    Msgs.sendMessage(ctx.channel.id, {
                        content: transformed,
                        _tsunderify_skip: true
                    });
                }
            })
        );
    },

    onUnload() {
        for (const unpatch of patches) {
            try {
                unpatch();
            } catch {}
        }

        patches.length = 0;
    }
};
      
