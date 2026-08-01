"use client";

import { useEffect, useState } from "react";


const messages = [
    "Different time zones, same obsession… you stay on my mind 24/7 💜",
    "One month with you and somehow you already feel like home 😌",
    "You’ve officially become my favorite notification 😏",
    "I didn’t expect one person to make my days this much better ❤️",
    "While you’re waking up, I’m probably smiling at your last text 🌸",
    "You make late nights, sleepy calls, and random smiles worth it 💫",
    "It’s only been a month and you already have my heart acting different 🫶",
    "You’re dangerously good at distracting me from work 😅",
    "Distance really tried… but then you showed up 💕",
    "I swear your voice fixes my mood faster than coffee ☕💜",
    "Every call with you feels too short honestly 🥺",
    "You make me miss someone in the sweetest way possible 🌹",
    "I’d cross every mile between Kenya and Canada just to steal one hug from you 😌",
    "You’ve made this past month feel like something straight out of a movie 🎬",
    "You’re cute, calming, and slightly addictive 😏",
    "I didn’t just fall for you… I crashed into you emotionally 💘",
    "You somehow make distance feel soft instead of painful 🌊",
    "You’re the reason my phone battery suffers these days 😂",
    "One month later and I still get excited seeing your name pop up 📱",
    "You’ve mastered the art of living in my head rent free 💭",
    "I miss you in the clingy, cute, slightly dramatic way 😭💜",
    "You make me want to work harder so one day I can close this distance ✨",
    "Even through a screen you still manage to make my heart race 😍",
    "Thank you for being patient, sweet, caring, and genuinely amazing these past weeks 🫶",
    "This past month with you has been one of my favorite chapters already 📖",
    "I appreciate every late-night call, every random laugh, and every little moment with you 💖",
    "You make affection feel effortless and natural 🌸",
    "I like you a dangerous amount already 😏",
    "Honestly… you’ve made my life softer, happier, and way more exciting 💜",
    "If this is only month one, I can’t wait to see what we become 💫",
    "You’re not just special to me… you’re becoming important in the scariest and sweetest way ❤️",
    "You somehow turned distance into butterflies 🦋",
    "I love how safe and comfortable you make me feel even from miles away 🫶",
    "You deserve appreciation for putting up with my random moods and weird hours 😂",
    "You’ve made this long-distance thing feel real, warm, and exciting 💕",
    "One day we’ll laugh about the distance while sitting next to each other 😌",
    "You’re the first person I want to talk to when something good happens 💜",
    "I’m not saying I’m addicted to you… but your texts definitely affect my mood 😅",
    "You make ordinary days feel special without even trying 🌸",
    "You somehow became my peace and my distraction at the same time 😏",
    "I could listen to you talk for hours and still want more 🫶",
    "The distance only makes finally seeing you someday feel even more exciting ✨",
    "You’ve made me smile at my phone way too much lately 😂",
    "I didn’t know someone so far away could feel this close 💖",
    "You’re sweet enough to ruin my tough guy image 😭💜",
    "I appreciate how you always make time for me despite everything 🫶",
    "You’ve turned checking my phone into a full-time hobby 📱",
    "I swear your attention is becoming my favorite addiction 😌",
    "You make flirting feel way too easy honestly 😏",
    "Every little thing about you keeps pulling me in deeper 💫",
    "You’ve made this past month unforgettable in the best way ❤️",
    "You somehow manage to calm me down and excite me at the same time 🌹",
    "You’re the type of person people write love songs about 🎶",
    "I miss your presence even though we’ve never been in the same room 🥺",
    "You make me want to become a better man for real 💜",
    "I appreciate your effort, your energy, and the way you care about us 💕",
    "You’re honestly becoming my favorite part of every day 🌸",
    "I hope you know how appreciated and wanted you are 😌",
    "You’ve made one month feel like something much bigger already 💫",
    "I can already tell you’re going to be hard to forget ❤️",
];

const girlfriendsDayMessages = [
    "Happy Girlfriend's Day to the girl who turned Kenya and Canada into just a small detail instead of a dealbreaker 💜",
    "Here's your virtual bouquet — every flower in it is a reminder of how much you mean to me 💐",
    "Today's just an excuse, but honestly I'd celebrate you every single day if I could 🌹",
    "No distance has ever stopped me from thinking you're the best thing that's happened to me this year 🌸",
    "Happy Girlfriend's Day, my favorite person in every timezone 🌍💜",
    "These flowers can't wilt, can't fade, and can't be stopped by any border — kind of like how I feel about you 🌷",
    "You make being a girlfriend from thousands of miles away look effortless. Happy Girlfriend's Day 🥹💜",
    "If I could hand you real flowers right now instead of emojis, I would've already run out the door 💐",
];

const giftMessages = [
    "Your gift is a promise: one day there'll be no oceans between us, just us 💜",
    "Inside this gift is every hug I owe you, saved up until Kenya and Canada finally meet 🫂",
    "Surprise — it's a virtual kiss 😘 and my word that you're worth every mile.",
    "This gift is simple: you, me, and every late-night call getting us closer to forever 💫",
    "It's not much, but it's my whole heart, wrapped up and shipped straight to you 💌",
    "Consider this your official title: Best Girlfriend, Any Timezone, Undefeated 🏆💜",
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