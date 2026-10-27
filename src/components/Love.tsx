"use client";

import { useEffect, useState } from "react";


const messages = [
    "We knew each other for years, and somehow life still found a way to make me fall for you differently 💜",
    "Funny how someone who was already part of my life became someone I can't imagine my days without 😌",
    "From knowing you back then to calling you mine now… I really like our story ❤️",
    "Canada may have taken you far away, but it hasn't changed how special you are to me 🌍💜",
    "You're still the same girl I knew, just with a new title: my favorite person 😏",
    "Sometimes I think about the memories we made before the distance, and I wish I could relive a few of them 🥹",
    "We weren't strangers who met online. We had a whole history before this love story even started 📖",
    "You went to Canada, but somehow left a little piece of yourself here with me 💕",
    "I never expected our friendship to lead us here, but I'm genuinely glad it did 🫶",
    "Different countries, different time zones, same girl distracting me from my code 😂💜",
    "You have no idea how easily one text from you can interrupt a perfectly productive coding session 😭",
    "I may not be the biggest fan of calls, but somehow you make me want to stay a little longer with you 😌",
    "You make me smile at my phone like there's something wrong with me 😂❤️",
    "I love that there's history between us, not just chemistry. We actually know each other 💫",
    "There's something special about falling for someone you've known for years and discovering a whole new side of them 💜",
    "Sometimes I wish Canada were just a short drive away instead of an entire international trip 😭",
    "If I could teleport for one evening, I'd spend it stealing your hugs and refusing to leave 🫂",
    "I miss the little things about being around you that a screen simply can't give back 🥺",
    "Some of my favorite memories with you happened before we even became official. Imagine what we're still going to create ❤️",
    "You were already someone I cared about. Now you've given me even more reasons to care 💕",
    "I still remember that we're not just two people who fell in love; we're two people with a past together 🫶",
    "You make the distance frustrating, but you also give me something beautiful to look forward to ✨",
    "I have actual memories of being close to you, which makes missing you feel a little too real sometimes 😭💜",
    "If you knew how often I randomly remember a moment we shared, you'd probably tease me about it all day 😏",
    "We have shared moments that are ours alone, and I love having memories that no distance can take away ❤️",
    "I won't lie, sometimes I wish I could rewind to those moments when you were right there beside me 🫂",
    "There's a difference between imagining being close to someone and remembering what it feels like. You make me understand that difference 💜",
    "I can't wait until seeing you doesn't require a countdown, a flight, or a thousand miles of planning ✈️",
    "You're cute, you're trouble, and you're becoming increasingly difficult to get out of my head 😏",
    "I like that I can tease you, be serious with you, and still feel like I'm talking to my old friend ❤️",
    "One of my favorite things about us is that we had a friendship before we had a relationship 🥹",
    "I hope we never lose the friendship underneath all this flirting and romance 💕",
    "I want us to keep laughing at silly things even when we're old enough to complain about everything 😂",
    "You're one of the few people who can make me feel both excited and completely comfortable at the same time 🫶",
    "I'm building my career, chasing my goals, and figuring life out, but I'm glad you're someone I get to share this journey with 💜",
    "I want a future where we don't have to squeeze affection into calls and messages anymore ✨",
    "One day, I want an ordinary day with you. No countdowns, no time-zone calculations, just us 😌",
    "Imagine me finishing work and actually getting to see you instead of staring at my screen waiting for a message 😂",
    "You're becoming part of the future I look forward to, and that's not something I take lightly ❤️",
    "I don't need every day to be a movie. Give me your company, our jokes, and a little peace, and I'm happy 💕",
    "I know long distance isn't always easy, but I appreciate that we're giving this a real chance 🫶",
    "I want us to keep choosing each other, not just when everything feels exciting, but when life gets busy too 💜",
    "You don't have to be perfect for me to appreciate you. Being you is already a pretty good start 😏",
    "You have officially become a very serious threat to my concentration and my sleep schedule 😂",
    "I could be thinking about a bug in my code and somehow end up thinking about you instead 😭💻",
    "My love language might include sending you affection and then going back to my coding cave 😂💜",
    "Even when I'm quiet or busy, it doesn't mean you've stopped mattering to me ❤️",
    "I like the kind of connection where we can be sweet without having to make everything a big production 😌",
    "You know the version of me from before we became a couple, and I love that you get to know the version I'm becoming too 💫",
    "We have history, chemistry, inside jokes, and a whole ocean of distance to defeat. Quite the combination 😏",
    "If our story were a project, I'd say we've already completed the setup phase. The best features are still coming 😂❤️",
    "You're my favorite plot twist, except you weren't exactly a stranger who came out of nowhere 📖💜",
    "I appreciate the effort you put into us, especially when our schedules and time zones don't make things simple 🫶",
    "I want to keep making memories with you that we'll eventually laugh about while sitting right next to each other 🌸",
    "There's something comforting about loving someone who has known you for years and still makes your heart act brand new ❤️",
    "I hope our relationship always leaves room for friendship, honesty, laughter, affection, and peace 💜",
    "I don't just want the exciting moments with you. I want the normal, everyday ones too 😌",
    "One day, I want us to look back at Kenya and Canada and say, 'Remember when we had to do all that just to spend time together?' 😂",
    "We've already come a long way from the friends we used to be. I'm curious about the people we'll become together 💫",
];

const girlfriendsDayMessages = [
    "Happy Girlfriend's Day to the girl I knew years ago and somehow get to love in a completely different way today 💜",
    "We were friends before we were us, and honestly, that makes our story even more special ❤️",
    "From the memories we made before Canada to the love we're building now, I'm grateful our story didn't end at friendship 🥹",
    "Happy Girlfriend's Day to my favorite person across time zones, oceans, and an unreasonable number of kilometres 🌍💜",
    "If I could be anywhere today, I'd choose wherever you are. Preferably close enough to steal a hug without asking 😏🫂",
    "You knew me before this relationship had a name, and now you're the girl who makes me smile at my phone like a fool 😂❤️",
    "Here's a virtual bouquet until I can give you real flowers and watch your face light up in person 💐",
    "Happy Girlfriend's Day, love. Thank you for being part of my past, my present, and someone I'm excited to make more memories with 💕",
];

const giftMessages = [
    "A little gift for the girl who went from being part of my history to being part of my heart 💜",
    "We've already shared memories I wouldn't trade for anything. Here's to the ones we haven't made yet 🫂❤️",
    "Surprise! Your gift comes with one virtual kiss, unlimited teasing rights, and a boyfriend who misses you 😘",
    "This gift can't replace a hug from me, but consider it a little reminder that you're loved all the way from Kenya to Canada 💌",
    "We had years of friendship before this chapter. I can't wait to see what the next chapters of our story look like 📖💜",
    "Official award: Best Girlfriend, Best Friend for Years, and the Biggest Threat to My Coding Productivity 🏆😂",
];

// falling flowers
const FlowerRain = () => {
    const petals = ["🌸", "🌷", "🌹", "🌺", "💐"];
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
                <span
                    key={i}
                    className="absolute animate-petal-fall"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: "-10%",
                        fontSize: `${16 + Math.random() * 18}px`,
                        animationDuration: `${5 + Math.random() * 5}s`,
                        animationDelay: `${Math.random() * 4}s`,
                    }}
                >
                    {petals[Math.floor(Math.random() * petals.length)]}
                </span>
            ))}
        </div>
    );
};

// floating hearts
const Hearts = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 12 }).map((_, i) => (
                <span
                    key={i}
                    className="absolute text-pink-300 opacity-40 animate-float-up"
                    style={{
                        left: `${Math.random() * 100}%`,
                        bottom: `-${Math.random() * 20}px`,
                        fontSize: `${12 + Math.random() * 20}px`,
                        animationDuration: `${6 + Math.random() * 6}s`,
                    }}
                >
                    💜
                </span>
            ))}
        </div>
    );
};

const Love = () => {
    const [displayText, setDisplayText] = useState("");
    const [visible, setVisible] = useState(false);
    const [typing, setTyping] = useState(false);
    const [pressed, setPressed] = useState(false);

    const [clickCount, setClickCount] = useState(0);
    const [disabled, setDisabled] = useState(false);

    // Girlfriend's Day celebration
    const [celebrating, setCelebrating] = useState(false);
    const [gfMessage, setGfMessage] = useState("");
    const [giftOpened, setGiftOpened] = useState(false);
    const [giftMessage, setGiftMessage] = useState("");

    // get today's date key
    const getTodayKey = () => {
        const today = new Date();
        return today.toDateString(); // e.g. "Tue Apr 14 2026"
    };

    // load stored data
    useEffect(() => {
        const storedDate = localStorage.getItem("love_date");
        const storedCount = localStorage.getItem("love_count");

        const today = getTodayKey();

        if (storedDate === today) {
            const count = Number(storedCount) || 0;
            setClickCount(count);
            if (count >= 2) setDisabled(true);
        } else {
            // reset for new day
            localStorage.setItem("love_date", today);
            localStorage.setItem("love_count", "0");
            setClickCount(0);
            setDisabled(false);
        }
    }, []);

    const updateStorage = (count: number) => {
        localStorage.setItem("love_count", count.toString());
    };

    const typeMessage = (text: string) => {
        setDisplayText("");
        setTyping(true);
        setVisible(true);

        let i = 0;
        const interval = setInterval(() => {
            setDisplayText(text.slice(0, i + 1));
            i++;

            if (i === text.length) {
                clearInterval(interval);
                setTyping(false);
            }
        }, 35);
    };

    const showMessage = () => {
        if (disabled) return;

        const randomMsg =
            messages[Math.floor(Math.random() * messages.length)];

        setPressed(true);

        setTimeout(() => {
            typeMessage(randomMsg);
        }, 150);

        setTimeout(() => setPressed(false), 300);

        const newCount = clickCount + 1;
        setClickCount(newCount);
        updateStorage(newCount);

        if (newCount >= 2) {
            // estimate typing duration based on message length
            const typingDuration = randomMsg.length * 35;

            setTimeout(() => {
                // small romantic pause after message finishes
                setTimeout(() => {
                    setDisabled(true);
                    typeMessage(
                        "Okay… that’s enough love for today 😌💜\nCome back tomorrow, I miss you already."
                    );
                }, 2200); // pause after typing finishes
            }, typingDuration);
        }
    };

    const startCelebration = () => {
        setGfMessage(
            girlfriendsDayMessages[
            Math.floor(Math.random() * girlfriendsDayMessages.length)
            ]
        );
        setGiftOpened(false);
        setCelebrating(true);
    };

    const openGift = () => {
        setGiftMessage(
            giftMessages[Math.floor(Math.random() * giftMessages.length)]
        );
        setGiftOpened(true);
    };

    return (
        <div className="min-h-screen bg-romantic flex flex-col items-center justify-center px-6 relative overflow-hidden">
            {/* glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className="w-[600px] h-[600px] rounded-full animate-pulse-slow"
                    style={{
                        background:
                            "radial-gradient(circle, hsl(270 60% 70% / 0.15), transparent 70%)",
                    }}
                />
            </div>

            <Hearts />

            <div className="relative z-10 text-center max-w-md">
                {/* avatar */}
                <div className="mb-6 flex justify-center animate-fade-in-up">
                    <div className="relative w-28 h-28 rounded-full overflow-hidden ring-2 ring-primary/60 glow-lilac animate-float">
                        <img
                            src="/me.jpeg"
                            alt="Me"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <h2 className="text-2xl font-semibold text-lilac mb-2 animate-fade-in-up">
                    For You 💜
                </h2>

                <p className="text-muted-foreground text-sm mb-10 animate-fade-in-up-delay">
                    Tap this when you miss me
                </p>

                {/* button */}
                <button
                    onClick={showMessage}
                    disabled={disabled}
                    className={`px-10 py-5 text-xl font-semibold rounded-2xl transition-all duration-300 mb-10
                        bg-primary text-primary-foreground glow-lilac
                        hover:scale-105 active:scale-95
                        ${pressed ? "opacity-70 scale-95" : ""}
                        ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
                >
                    {disabled ? "Come back tomorrow my Queen 💜" : "Give me love 💜"}
                </button>

                {/* girlfriend's day button */}
                <button
                    onClick={startCelebration}
                    className="block mx-auto -mt-6 mb-10 px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300
                        bg-secondary/60 text-lilac border border-border glow-lilac
                        hover:scale-105 active:scale-95"
                >
                    Happy Girlfriend&apos;s Day 💐
                </button>

                {/* message box */}
                {visible && (
                    <div className="mt-4 p-6 rounded-2xl bg-secondary/50 backdrop-blur-md border border-border transition-all duration-300">
                        <p className="text-xl text-lilac-soft font-medium min-h-[60px] whitespace-pre-line">
                            {displayText}
                            <span className="animate-pulse">|</span>
                        </p>
                    </div>
                )}
            </div>

            {/* girlfriend's day celebration overlay */}
            {celebrating && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm px-6">
                    <FlowerRain />

                    <button
                        onClick={() => setCelebrating(false)}
                        aria-label="Close"
                        className="absolute top-6 right-6 text-2xl text-lilac-soft hover:scale-110 transition-transform"
                    >
                        ✕
                    </button>

                    <div className="relative z-10 text-center max-w-md animate-pop-in">
                        <div className="text-6xl mb-4 animate-float">💐</div>

                        <h2 className="text-2xl font-semibold text-lilac mb-6">
                            Happy Girlfriend&apos;s Day
                        </h2>

                        <div className="p-6 rounded-2xl bg-secondary/50 backdrop-blur-md border border-border mb-6">
                            <p className="text-lg text-lilac-soft font-medium whitespace-pre-line">
                                {gfMessage}
                            </p>
                        </div>

                        {!giftOpened ? (
                            <button
                                onClick={openGift}
                                className="px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300
                                    bg-primary text-primary-foreground glow-lilac
                                    hover:scale-105 active:scale-95"
                            >
                                Tap to open your gift 🎁
                            </button>
                        ) : (
                            <div className="p-6 rounded-2xl bg-secondary/50 backdrop-blur-md border border-border animate-pop-in">
                                <p className="text-xl text-lilac-soft font-medium whitespace-pre-line">
                                    {giftMessage}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Love;