// リストのシャッフル
const shuffle = arr => {
    const newArr = [...arr];

    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }

    return newArr;
};

// 全て選択するチェックボックスの実装
const allRange = document.getElementById("allRange");
const range = document.querySelectorAll(".range");

allRange.addEventListener("click", () => {
    for (i of range) {
        allRange.checked == true ? i.checked = true : i.checked = false;
    }
});

range.forEach(elem => {
    elem.addEventListener("click", () => {
        if (elem.checked == false) {
            allRange.checked = false;
        }
        
        if (document.querySelectorAll(".range:checked").length == range.length) {
            allRange.checked = true;
        }
    });
});

// 百人一首のリスト
// 注意 [0]が上の句で[1]が下の句
const one = [
    ["むらさめの\nつゆもまだひぬ\nまきのはに", "きりたちのぼる\nあきのゆふくれ"],
    ["すみのえの\nきしによるなみ\nよるさえや", "ゆめのかよひち\nひとめよくらむ"],
    ["めぐりあいて\nみしやそれとも\nわかぬまに", "くもかくれにし\nよはのつきかな"],
    ["ふくからに\nあきのくさきの\nしおるれば", "むへやまかせを\nあらしといふらむ"],
    ["さびしさに\nやどをたちいでて\nながむれば", "いつこもおなし\nあきのゆふくれ"],
    ["ほととぎす\nなきつるかたを\nながむれば", "たたありあけの\nつきそのこれる"],
    ["せをはやみ\nいわにせかるる\nたきがわの", "われてもすゑに\nあはむとそおもふ"]
];

const two = [
    ["あしびきの\nやまどりのをの\nしだりをの", "ながながしよを\nひとりかもねむ"],
    ["たごのうらに\nうちいでてみれば\nしろたへの", "ふじのたかねに\nゆきはふりつつ"],
    ["おくやまに\nもみぢふみわけ\nなくしかの", "こゑきくときぞ\nあきはかなしき"],
    ["かささぎの\nわたせるはしに\nおくしもの", "しろきをみれば\nよぞふけにける"],
    ["これやこの\nゆくもかへるも\nわかれては", "しるもしらぬも\nあふさかのせき"],
    ["つくばねの\nみねよりおつる\nみなのがは", "こひぞつもりて\nふちとなりぬる"],
    ["みちのくの\nしのぶもぢずり\nたれゆゑに", "みだれそめにし\nわれならなくに"],
    ["たちわかれ\nいなばのやまの\nみねにおふる", "まつとしきかば\nいまかへりこむ"],
    ["ちはやぶる\nかみよもきかず\nたつたがは", "からくれなゐに\nみづくくるとは"],
    ["わびぬれば\nいまはたおなじ\nなにはなる", "みをつくしても\nあはむとぞおもふ"],
    ["つきみれば\nちぢにものこそ\nかなしけれ", "わがみひとつの\nあきにはあらねど"],
    ["このたびは\nぬさもとりあへず\nたむけやま", "もみぢのにしき\nかみのまにまに"],
    ["をぐらやま\nみねのもみぢば\nこころあらば", "いまひとたびの\nみゆきまたなむ"],
    ["ひさかたの\nひかりのどけき\nはるのひに", "しづこころなく\nはなのちるらむ"],
    ["たれをかも\nしるひとにせむ\nたかさごの", "まつもむかしの\nともならなくに"],
    ["なつのよは\nまだよひながら\nあけぬるを", "くものいづこに\nつきやどるらむ"],
    ["しらつゆに\nかぜのふきしく\nあきののは", "つらぬきとめぬ\nたまぞちりける"],
    ["しのぶれど\nいろにいでにけり\nわがこひは", "ものやおもふと\nひとのとふまで"],
    ["こひすてふ\nわがなはまだき\nたちにけり", "ひとしれずこそ\nおもひそめしか"],
    ["あひみての\nのちのこころに\nくらぶれば", "むかしはものを\nおもはざりけり"],
    ["ゆらのとを\nわたるふなびと\nかぢをたえ", "ゆくへもしらぬ\nこひのみちかな"],
    ["やへむぐら\nしげれるやどの\nさびしきに", "ひとこそみえね\nあきはきにけり"],
    ["かくとだに\nえやはいぶきの\nさしもぐさ", "さしもしらじな\nもゆるおもひを"],
    ["あけぬれば\nくるるものとは\nしりながら", "なほうらめしき\nあさぼらけかな"],
    ["たきのおとは\nたえてひさしく\nなりぬれど", "なこそながれて\nなほきこえけれ"],
    ["やすらはで\nねなましものを\nさよふけて", "かたぶくまでの\nつきをみしかな"],
    ["いにしへの\nならのみやこの\nやへざくら", "けふここのへに\nにほひぬるかな"],
    ["よをこめて\nとりのそらねは\nはかるとも", "よにあふさかの\nせきはゆるさじ"],
    ["うらみわび\nほさぬそでだに\nあるものを", "こひにくちなむ\nなこそをしけれ"],
    ["もろともに\nあはれとおもへ\nやまざくら", "はなよりほかに\nしるひともなし"],
    ["ゆふされば\nかどたのいなば\nおとづれて", "あしのまろやに\nあきかぜぞふく"],
    ["おとにきく\nたかしのはまの\nあだなみは", "かけじやそでの\nぬれもこそすれ"],
    ["たかさごの\nをのへのさくら\nさきにけり", "とやまのかすみ\nたたずもあらなむ"],
    ["うかりける\nひとをはつせの\nやまおろしよ", "はげしかれとは\nいのらぬものを"],
    ["おもひわび\nさてもいのちは\nあるものを", "うきにたへぬは\nなみだなりけり"],
    ["よもすがら\nものおもふころは\nあけやらで", "ねやのひまさへ\nつれなかりけり"],
    ["たまのをよ\nたえなばたえね\nながらへば", "しのぶることの\nよわりもぞする"],
    ["みせばやな\nおじまのあまの\nそでだにも", "ぬれにぞぬれし\nいろはかはらず"],
    ["きりぎりす\nなくやしもよの\nさむしろに", "ころもかたしき\nひとりかもねむ"],
    ["みよしのの\nやまのあきかぜ\nさよふけて", "ふるさとさむく\nころもうつなり"],
    ["こぬひとを\nまつほのうらの\nゆふなぎに", "やくやもしほの\nみもこがれつつ"],
    ["ももしきや\nふるきのきばの\nしのぶにも", "なほあまりある\nむかしなりけり"]
];

const three = [
    ["あきのたの\nかりほのいほの\nとまをあらみ", "わがころもでは\nつゆにぬれつつ"],
    ["あまのはら\nふりさけみれば\nかすがなる", "みかさのやまに\nいでしつきかも"],
    ["はなのいろは\nうつりにけりな\nいたづらに", "わがみよにふる\nながめせしまに"],
    ["あまつかぜ\nくものかよひぢ\nふきとぢよ", "をとめのすがた\nしばしとどめむ"],
    ["いまこむと\nいひしばかりに\nながつきの", "ありあけのつきを\nまちいでつるかな"],
    ["なにしおはば\nあふさかやまの\nさねかづら", "ひとにしられで\nくるよしもがな"],
    ["あらざらむ\nこのよのほかの\nおもひでに", "いまひとたびの\nあふこともがな"],
    ["あらしふく\nみむろのやまの\nもみぢばは", "たつたのかはの\nにしきなりけり"],
    ["ありあけの\nつれなくみえし\nわかれより", "あかつきばかり\nうきものはなし"],
    ["ありまやま\nゐなのささはら\nかぜふけば", "いでそよひとを\nわすれやはする"],
    ["あはぢしま\nかよふちどりの\nなくこゑに", "いくよねざめぬ\nすまのせきもり"],
    ["あはれとも\nいふべきひとは\nおもほえで", "みのいたづらに\nなりぬべきかな"],
    ["あきかぜに\nたなびくくもの\nたえまより", "もれいづるつきの\nかげのさやけさ"],
    ["あさぢふの\nをののしのはら\nしのぶれど", "あまりてなどか\nひとのこひしき"],
    ["あふことの\nたえてしなくば\nなかなかに", "ひとをもみをも\nうらみざらまし"],
    ["いまはただ\nおもひたえなむ\nとばかりを", "ひとづてならで\nいふよしもがな"],
    ["おほえやま\nいくののみちの\nとほければ", "まだふみもみず\nあまのはしだて"],
    ["おほけなく\nうきよのたみに\nおほふかな", "わがたつそまに\nすみぞめのそで"],
    ["かぜそよぐ\nならのをがわの\nゆふぐれは", "みそぎぞなつの\nしるしなりける"],
    ["かぜをいたみ\nいはうつなみの\nおのれのみ", "くだけてものを\nおもふころかな"],
    ["ながからむ\nこころもしらず\nくろかみの", "みだれてけさは\nものをこそおもへ"],
    ["ながらへば\nまたこのごろや\nしのばれむ", "うしとみしよぞ\nいまはこひしき"],
    ["なげきつつ\nひとりぬるよの\nあくるまは", "いかにひさしき\nものとかはしる"],
    ["なげけとて\nつきやはものを\nおもはする", "かこちがおなる\nわがなみだかな"],
    ["はなさそふ\nあらしのにはの\nゆきならで", "ふりゆくものは\nわがみなりけり"],
    ["はるすぎて\nなつきにけらし\nしろたへの", "ころもほすてふ\nあまのかぐやま"],
    ["はるのよの\nゆめばかりなる\nたまくらに", "かひなくたたむ\nなこそをしけれ"],
    ["ひとはいさ\nこころもしらず\nふるさとは", "はなぞむかしの\nかににほひける"],
    ["ひともをし\nひともうらめし\nあぢきなく", "よをおもふゆゑに\nものおもふみは"],
    ["みかきもり\nゑじのたくひの\nよるはもえ", "ひるはきえつつ\nものをこそおもへ"],
    ["みかのはら\nわきてながるる\nいづみがは", "いつみきとてか\nこひしかるらむ"],
    ["やまがはに\nかぜのかけたる\nしがらみは", "ながれもあへぬ\nもみぢなりけり"],
    ["やまざとは\nふゆぞさびしさ\nまさりける", "ひとめもくさも\nかれぬとおもへば"],
    ["わがいほは\nみやこのたつみ\nしかぞすむ", "よをうぢやまと\nひとはいふなり"],
    ["わがそでは\nしほひにみえぬ\nおきのいしの", "ひとこそしらね\nかわくまもなし"],
    ["わすらるる\nみをばおもはず\nちかひてし", "ひとのいのちの\nをしくもあるかな"],
    ["わすれじの\nゆくすゑまでは\nかたければ", "けふをかぎりの\nいのちともがな"]
];

const four = [
    ["こころあてに\nおらばやおらむ\nはつしもの", "おきまどはせる\nきくのはな"],
    ["こころにも\nあらでうきよに\nながらへば", "こひしかるべき\nよはのつきかな"],
    ["ちぎりおきし\nさせもがつゆを\nいのちにて", "あはれことしの\nあきもいぬめり"],
    ["ちぎりきな\nかたみにそでを\nしぼりつつ", "すゑのまつやま\nなみこさじとは"],
    ["なにはえの\nあしのかりねの\nひとよゆゑ", "みをつくしてや\nこひわたるべき"],
    ["なにはがた\nみじかきあしの\nふしのまも", "あはでこのよを\nすぐしてよとや"]
];

const five = [
    ["よのなかは\nつねにもがもな\nなぎさこぐ", "あまのをぶねの\nつなでかなしも"],
    ["よのなかよ\nみちこそなけれ\nおもひいる", "やまのおくにも\nしかぞなくなる"]
];

const six = [
    ["あさぼらけ\nありあけのつきと\nみるまでに", "よしののさとに\nふれるしらゆき"],
    ["あさぼらけ\nうぢのかはぎり\nたえだえに", "あらはれわたる\nせぜのあじろぎ"],
    ["きみがため\nおしからざりし\nいのちさへ", "ながくもがなと\nおもひけるかな"],
    ["きみがため\nはるののにいでて\nわかなつむ", "わがころもでに\nゆきはふりつつ"],
    ["わたのはら\nこぎいでてみれば\nひさかたの", "くもゐにまがふ\nおきつしらなみ"],
    ["わたのはら\nやそしまかけて\nこぎいでぬと", "ひとにはつげよ\nあまのつりぶね"]
];

const ranges = {
    one: one,
    two: two,
    three: three,
    four: four,
    five: five,
    six: six
};

const form = document.getElementById("form");
const presentText = document.getElementById("presentText");
const nextButton = document.getElementById("nextButton");
const modeSelect = document.getElementById("mode");
const resultArea = document.querySelector(".result");
const quizHuda = document.getElementById("quizHuda");
const hudas = [
    document.getElementById("huda1"),
    document.getElementById("huda2"),
    document.getElementById("huda3"),
    document.getElementById("huda4")
];

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const checked = document.querySelectorAll('.range:checked');
    const selected = [...checked].flatMap((input) => ranges[input.value]);

    if (selected.length === 0) {
        alert("範囲を選択してください");
        return;
    }

    const quiz = shuffle(selected);

    const mode = modeSelect.value;

    resultArea.innerHTML = "";

    let score = 0;

    for (let i = 0; i < quiz.length; i++) {
        const target = quiz[i];

        presentText.innerText = `${i + 1}/${quiz.length}`;
        nextButton.style.visibility = "hidden";
        quizHuda.innerText = mode === "upBottom" ? target[0] : target[1];

        let distractors = selected.filter(card => card !== target);
        if (distractors.length < 3) {
            // この状態になるのは5字決まりのみ選択したときなので
            // その場合だけ考えるとquizのlengthは2なので足りないのは2つ
            // だから2つ外からランダムに持ってくる
            distractors = [...distractors, ...shuffle(
                [...one, ...two, ...three, ...four, ...six]
                ).slice(0, 2)
            ];
        }

        const choices = shuffle([
            mode === "upBottom" ? target[1] : target[0],
            ...(shuffle(distractors).slice(0, 3)).map(c => mode === "upBottom"? c[1] : c[0])
        ]);

        const answerIndex = choices.indexOf(mode === "upBottom" ? target[1] : target[0]);

        for (let j = 0; j < hudas.length; j++) {
            hudas[j].innerText = choices[j];

            hudas[j].onclick = () => {
                if (j === answerIndex) {
                    score++;
                    presentText.innerText += "\n\n正解！";
                } else {
                    presentText.innerText += "\n\n不正解\n正解：" + (mode === "upBottom" ? target[1] : target[0]);
                }

                nextButton.style.visibility = "visible";

                hudas.forEach(huda => {
                    huda.onclick = null;
                });
            };
        }

        await new Promise(resolve => {
            hudas.forEach(huda => {
                huda.onclick = (oldClick => {
                    return () => {
                        oldClick();
                        resolve();
                    };
                })(huda.onclick);
            });
        });
        
        await new Promise(resolve => {
            nextButton.onclick = () => resolve();
        });
    }

    presentText.innerText = "終了！";
    nextButton.style.visibility = "hidden";

    quizHuda.innerHTML = "";

    hudas.forEach(huda => {
        huda.innerText = "";
        huda.onclick = null;
    });

    resultArea.innerText =
        `正解数：${score}/${quiz.length}\n` +
        `正答率：${Math.round(score / quiz.length * 100)}%`;
});
