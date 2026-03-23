export type Lesson = {
  title: string;
  body: string[];
};

export type Module = {
  num: string;
  slug: string;
  title: string;
  intro: string;
  lessons: Lesson[];
};

export const modules: Module[] = [
  {
    num: "01",
    slug: "foundations",
    title: "Foundations of a Successful Trainer",
    intro: "Before you think about space, equipment, or clients — you need to understand what separates trainers who last from those who burn out. It's not certifications. It's not social media. It's the fundamentals that most trainers overlook.",
    lessons: [
      {
        title: "Characteristics of Successful Personal Trainers",
        body: [
          "The fitness industry has a high turnover rate. Most trainers quit within two years — not because they lack knowledge, but because they treat training like a hobby instead of a profession.",
          "The trainers who build lasting careers share a common set of traits: they show up on time, every time. They communicate clearly with clients. They hold themselves accountable when results are slow. They continue learning long after they're certified.",
          "Ask yourself honestly: Are you coachable? Are you reliable? Do you follow through on what you say? These traits matter more than any training methodology you'll ever learn.",
        ],
      },
      {
        title: "Professionalism, Reliability, and Client Trust",
        body: [
          "Your clients are paying you to show up — physically and mentally. Being five minutes late, distracted on your phone, or unprepared for a session erodes trust fast. And in personal training, trust is your entire business.",
          "Professionalism means having a cancellation policy and enforcing it. It means remembering your client's goals, their limitations, their schedule. It means following up when they miss a session.",
          "Reliability is your most powerful marketing tool. A trainer who shows up consistently, communicates well, and delivers results will always have a full schedule — word of mouth alone will fill it.",
        ],
      },
      {
        title: "The Intangibles That Separate Average Trainers from Long-Term Earners",
        body: [
          "Two trainers can have the same certification and the same program design skills. One earns $30k a year; the other earns $100k+. The difference is almost never technical knowledge.",
          "Long-term earners build relationships. They remember birthdays. They celebrate client milestones. They make people feel seen and supported, not just supervised.",
          "They also know how to handle adversity — plateaus, client frustration, slow periods. They don't panic. They adapt. They stay the course because they've built something worth staying for.",
        ],
      },
      {
        title: "Why Showing Up Consistently Matters More Than Perfection",
        body: [
          "You will never have the perfect program, the perfect space, or the perfect client roster. Waiting for perfect conditions before going all-in is how trainers stay stuck.",
          "The best thing you can do for your business right now is show up — every day, with every client — at 100% effort. That consistency compounds. Six months from now, a year from now, it becomes a reputation. And a reputation becomes referrals.",
          "Perfection is the enemy of progress. Show up. Adjust as you go.",
        ],
      },
    ],
  },
  {
    num: "02",
    slug: "philosophy",
    title: "Training Philosophy & Special Populations",
    intro: "Having a clear training philosophy isn't just good programming — it's a business differentiator. Clients choose trainers they believe in. When you can articulate your approach and who you serve best, you attract better clients and retain them longer.",
    lessons: [
      {
        title: "Developing Your Training Philosophy",
        body: [
          "Your training philosophy is the framework that guides every program you write. It should answer: What do I believe produces the best long-term results? What principles do I never compromise on?",
          "Common pillars include: movement quality before load, progressive overload, consistency over intensity, and individualization over cookie-cutter programs. Figure out what you believe — and be able to say it clearly.",
          "Clients don't just buy training. They buy belief. When you speak with conviction about your approach, they trust you faster and stay longer.",
        ],
      },
      {
        title: "Functional Training, Corrective Exercise, Conditioning & Hypertrophy",
        body: [
          "Functional training focuses on movement patterns that carry over to real life — hinging, squatting, pushing, pulling, carrying. It's foundational for most general population clients.",
          "Corrective exercise addresses movement dysfunction and imbalances. Learning to assess and correct these issues sets you apart from trainers who just load broken patterns.",
          "Conditioning and hypertrophy represent two ends of the spectrum — aerobic capacity and muscle building. Understanding how to program for both, and when to blend them, makes you versatile and valuable.",
        ],
      },
      {
        title: "Working With Elderly Clients",
        body: [
          "Elderly clients are one of the most underserved and most loyal segments in personal training. They have disposable income, they show up consistently, and they refer their friends.",
          "Training older adults requires understanding how aging affects mobility, bone density, balance, and recovery. Slower progressions, emphasis on fall prevention, and joint-friendly exercise selection are essential.",
          "The goal isn't to make them athletes — it's to make them independent. When you help a 70-year-old get off the floor without help, you've changed their life. That's the kind of result that generates lifelong clients.",
        ],
      },
      {
        title: "Working With Special Needs Clients",
        body: [
          "Training clients with physical or cognitive special needs requires patience, creativity, and a willingness to learn outside your comfort zone. It also requires clear communication with healthcare providers when appropriate.",
          "These clients are often overlooked by the mainstream fitness industry. Trainers willing to serve them well build deep loyalty and a reputation that stands apart.",
          "Always get medical clearance, understand contraindications, and document progress carefully. The reward — seeing someone overcome a limitation they were told was permanent — is unlike anything else in this industry.",
        ],
      },
      {
        title: "Identifying and Serving Your Target Market",
        body: [
          "You cannot be everything to everyone. The trainers who try to serve all demographics typically serve none of them exceptionally well.",
          "Your best clients are often reflections of yourself — people who share your background, values, or goals. If you competed in athletics, you may connect best with athletes. If you've overcome a health challenge, you may resonate most with that population.",
          "Define your niche clearly. Build your programming, your marketing, and your communication around that niche. Specificity builds trust.",
        ],
      },
    ],
  },
  {
    num: "03",
    slug: "business-models",
    title: "Business Models in Personal Training",
    intro: "Most trainers default to whatever model is easiest to access — usually a box gym. But the model you choose determines your income ceiling, your stress level, and your freedom. Understanding all your options is the first step to making a smart decision.",
    lessons: [
      {
        title: "Box Gym vs. Private Studio vs. Ownership",
        body: [
          "Box gyms (commercial gyms like LA Fitness, Planet Fitness, Anytime Fitness) offer a built-in client base, equipment, and infrastructure. But they take a significant cut of your revenue — often 40-60% — and you have limited control over your schedule and environment.",
          "Renting space in a private studio gives you more autonomy. You pay a flat fee or hourly rate, keep more of what you earn, and work in a better environment. The tradeoff: you're responsible for finding your own clients.",
          "Ownership — running your own facility — has the highest upside and the most risk. Done right, it creates a scalable business. Done wrong, it creates a very expensive job. This course will help you do it right.",
        ],
      },
      {
        title: "The Power of Shared Space and Strength in Numbers",
        body: [
          "One of the most underutilized models in personal training is shared space. Two or more trainers splitting the cost of a facility can dramatically reduce individual overhead while maintaining a professional environment.",
          "This model works especially well for trainers who are building their client base. You split rent, utilities, and insurance — but each trainer keeps their own revenue and client relationships.",
          "Shared space also creates accountability and community. You're more likely to show up when someone else is counting on the space being maintained.",
        ],
      },
      {
        title: "Location, Rent, and Accessibility",
        body: [
          "Location determines everything from your client demographic to your monthly overhead. A high-traffic, visible location costs more but may attract walk-in business. A lower-visibility spot costs less but requires stronger marketing.",
          "Before signing any lease, ask: Who lives and works within 2 miles? Can my target clients afford to get here easily? Is there parking? Is the space accessible for older or mobility-limited clients?",
          "Negotiate everything. First month free, tenant improvement allowances, and flexible lease terms are all on the table — especially in slower commercial markets.",
        ],
      },
      {
        title: "Rent, Utilities, and Understanding Your True Monthly Cost",
        body: [
          "The number on the lease is never the full cost. Add utilities (electric is the big one in a gym — HVAC and lighting run constantly), internet, insurance, cleaning supplies, and any equipment maintenance.",
          "A space listed at $2,000/month may realistically cost $2,800-$3,200/month all-in. Build your projections on the real number, not the advertised one.",
          "A common rule of thumb: your facility cost should not exceed 25-30% of your projected monthly revenue. If you can't realistically train enough clients to hit that ratio, the space is too expensive.",
        ],
      },
      {
        title: "Gym Etiquette as an Owner",
        body: [
          "When you own the space, you set the culture. That means establishing clear rules around equipment use, cleanliness, noise, and client behavior — and enforcing them consistently.",
          "Post your policies visibly. Brief new clients on expectations before their first session. Lead by example: re-rack your own weights, wipe down equipment, keep the space professional.",
          "A clean, organized, respectful gym environment isn't just aesthetic — it communicates to clients that they're in a professional operation. That perception justifies premium pricing.",
        ],
      },
    ],
  },
  {
    num: "04",
    slug: "startup-costs",
    title: "Startup Costs & Equipment Strategy",
    intro: "The biggest mistake new gym owners make is overinvesting in equipment before they have the clients to justify it. This module will show you how to open lean, look professional, and scale your equipment investment alongside your revenue.",
    lessons: [
      {
        title: "Starting Small and Scaling Smart",
        body: [
          "You do not need a fully-equipped 3,000 sq ft facility to start training clients at a high level. Many of the most successful private trainers started in a 600 sq ft space with $5,000 worth of equipment.",
          "The goal in year one is not to build your dream gym — it's to build your client base. Equipment comes later, funded by the revenue those clients generate.",
          "Start with the equipment that serves the most people and the most goals. As your client base grows and your revenue stabilizes, reinvest strategically.",
        ],
      },
      {
        title: "Avoiding Monthly Equipment Payments",
        body: [
          "Financing equipment is one of the fastest ways to kill a new gym's cash flow. Monthly payments on a treadmill, a squat rack, and a cable machine can easily add $800-$1,500/month to your overhead before you've trained a single client.",
          "If you cannot pay cash for a piece of equipment, you cannot afford it yet. This is a hard rule that will save your business.",
          "The exception: if a single piece of equipment is the direct reason clients are choosing you, and you have the client base to support the payment, a small, short-term financing arrangement may make sense. But it should be the exception, not the default.",
        ],
      },
      {
        title: "What You Actually Need to Open",
        body: [
          "A functional private training space can be built for under $10,000. Essentials include: a power rack or squat stand, a barbell and bumper plates, a set of dumbbells (adjustable or a limited range), resistance bands, a few kettlebells, and a quality adjustable bench.",
          "Cardio equipment is optional at launch, especially if you're primarily strength-focused. A jump rope costs $15 and covers conditioning for most clients.",
          "Mirrors, good lighting, a quality sound system, and a clean floor make a bigger impression on clients than the brand of your barbells. Invest in the experience, not just the hardware.",
        ],
      },
      {
        title: "Buying Used Equipment: Where and How",
        body: [
          "Used commercial gym equipment is one of the best deals in the fitness industry. Gyms close all the time, and their equipment hits the market at 20-40 cents on the dollar.",
          "Facebook Marketplace is your best source for local deals. Search daily, move fast when you find something priced right, and always inspect in person before buying.",
          "Play It Again Sports specializes in used fitness equipment and often has commercial-grade pieces at accessible prices. OfferUp is another strong option, especially for individual sellers.",
          "What to avoid: worn cable pulleys, cracked upholstery, and any cardio equipment with motor issues. Stick to simple, durable pieces — barbells, plates, racks, and dumbbells hold up indefinitely.",
        ],
      },
    ],
  },
  {
    num: "05",
    slug: "overhead",
    title: "Overhead & Financial Awareness",
    intro: "Overhead kills more gyms than competition does. Not because owners spend recklessly, but because they don't truly understand what their expenses cost them — in dollars, in hours, and in stress. This module changes that.",
    lessons: [
      {
        title: "Understanding True Overhead",
        body: [
          "Overhead is every dollar that leaves your account whether you train a single client or not. Rent, utilities, insurance, software subscriptions, cleaning supplies, equipment maintenance — all of it runs whether your schedule is full or empty.",
          "Write down every fixed expense, every recurring expense, and every variable expense you expect to have. Add them up. That number is your monthly break-even point. Everything above it is profit. Everything below it is debt.",
          "Most trainers who struggle financially aren't bad at making money — they're bad at knowing where it goes. Awareness is the first fix.",
        ],
      },
      {
        title: "Rent",
        body: [
          "Rent is your largest fixed expense and the least flexible. Once you sign a lease, you're committed regardless of revenue. This is why choosing the right space at the right price is the single most important financial decision you'll make.",
          "Negotiate your lease before you sign. Ask for a build-out allowance, first month free, and a 12-month option before committing to a longer term. If a landlord won't negotiate at all, that's a sign of how the relationship will go.",
          "Revisit your rent-to-revenue ratio quarterly. If your rent is eating more than 25-30% of gross revenue, you either need to raise prices, increase volume, or find a more affordable space.",
        ],
      },
      {
        title: "Utilities",
        body: [
          "Electric is the primary utility concern in a gym. HVAC running continuously, lighting, and any cardio equipment all draw significant power. Ask the landlord or previous tenant for average monthly utility bills before signing.",
          "Small adjustments add up: programmable thermostats, LED lighting, and turning off equipment between sessions can meaningfully reduce your monthly electric bill.",
          "Internet is non-negotiable for running a modern business — scheduling software, payment processing, and music streaming all require it. Budget $80-$120/month for a reliable business-grade connection.",
        ],
      },
      {
        title: "Insurance",
        body: [
          "General liability insurance is not optional. One injury, one lawsuit — even a frivolous one — can bankrupt an uninsured trainer or gym owner.",
          "You need at minimum: general liability ($1-2M coverage), professional liability (errors and omissions), and property coverage if you own equipment. Budget $150-$300/month for a small private facility.",
          "Shop multiple providers. NSCA, NASM, and ACE all have affiliated insurance programs. Independent brokers who specialize in fitness businesses can often find better rates than going direct.",
        ],
      },
      {
        title: "How Overhead Impacts Pricing, Profit, and Stress",
        body: [
          "Here's the equation most trainers get backwards: they set their prices first and hope the revenue covers their overhead. It should be the other way around.",
          "Calculate your overhead first. Add your desired personal income. Divide by the number of training hours you're realistically willing to work. That's your minimum hourly rate. Work backwards from there to set session and package pricing.",
          "High overhead creates pressure to fill your schedule at any price, which leads to undercharging, overworking, and burnout. Low overhead gives you freedom — to be selective, to charge what you're worth, and to turn down clients who aren't a fit.",
        ],
      },
    ],
  },
  {
    num: "06",
    slug: "clients",
    title: "Getting Clients: Marketing & Pricing",
    intro: "You can be the best trainer in your city and go broke if nobody knows you exist. This module covers the client acquisition strategies that actually work for independent trainers — most of them free, all of them proven.",
    lessons: [
      {
        title: "Word-of-Mouth: Your Most Powerful Marketing Tool",
        body: [
          "Word-of-mouth referrals are the highest-quality leads in personal training. They arrive pre-sold, they stay longer, and they refer others. The best thing you can do for your marketing is be so good that your clients become your sales team.",
          "Make it easy for clients to refer you. When a client tells you they have a friend who needs a trainer, follow up immediately — don't wait for the referral to materialize on its own. Ask directly: 'Would you be comfortable introducing me?'",
          "Acknowledge and reward referrals. A handwritten thank-you, a free session, or a discount on their next package costs you very little and reinforces the behavior you want.",
        ],
      },
      {
        title: "Free Session Referrals",
        body: [
          "Offering a free introductory session is one of the most effective client acquisition strategies in personal training. The key is who offers it and how.",
          "Train your existing clients to give out complimentary session passes to their friends. When it comes from a friend — not a stranger on Instagram — the conversion rate is dramatically higher.",
          "Structure the free session to sell. Show the prospective client something meaningful, give them a taste of your approach, and end with a clear next step: 'Here's what I'd recommend for you over the next 90 days.'",
        ],
      },
      {
        title: "Client Gift Cards",
        body: [
          "One of the most creative referral tools is the gift card model: give your existing clients a branded gift card they can present to a friend or family member as a gift.",
          "This reframes the referral from 'I'm sending you to my trainer' to 'I got you something.' The recipient feels like they received a gift, not a sales pitch. Conversion rates are significantly higher.",
          "Gift cards also create accountability — someone gave them something of value, and they're more likely to actually use it.",
        ],
      },
      {
        title: "Social Media and Community Exposure",
        body: [
          "You don't need tens of thousands of followers to get clients from social media. You need to be consistently visible to the right people in your local market.",
          "Instagram and Facebook remain the most effective platforms for local fitness marketing. Post regularly — client transformations (with permission), training clips, educational content, and behind-the-scenes of your facility. Show people what it's like to train with you.",
          "Engage with your local community: sponsor a youth sports team, show up at local events, partner with a physical therapist or chiropractor who can refer clients. Offline community presence still drives significant business.",
        ],
      },
      {
        title: "Targeted Advertising",
        body: [
          "Once you have a working offer and a client base to validate it, paid advertising can accelerate growth. Facebook and Instagram ads allow you to target by ZIP code, age, income, and interests — making it possible to reach exactly your ideal client.",
          "Start with a small budget ($10-$20/day) and a single clear offer: a free consultation, a discounted first session, or a free download. Test one ad at a time, measure results, and scale what works.",
          "Don't run ads until you know your offer converts. Spending money to send traffic to a broken sales process is waste. Get your in-person conversion process dialed in first.",
        ],
      },
      {
        title: "Pricing Strategies for Long-Term Income",
        body: [
          "Undercharging is a trap. It feels safe because it seems easier to sell a cheaper service — but it forces you to work more hours to hit the same income, which leads to burnout and resentment.",
          "Price based on the value you deliver, not on what the gym down the street charges. If you produce results, if you show up consistently, if your clients stay with you for years — your price should reflect that.",
          "Package pricing outperforms per-session pricing for cash flow and retention. A 12-session package paid upfront means your client is committed. Consider tiered options: a starter package, a standard package, and a premium package with higher-touch service.",
        ],
      },
    ],
  },
  {
    num: "07",
    slug: "supplements",
    title: "Supplement Promotion",
    intro: "Supplements can be a legitimate secondary income stream for personal trainers — but only when approached carefully. This module covers the real risk/reward picture and how to protect yourself legally and professionally.",
    lessons: [
      {
        title: "Promoting Supplements as a Trainer",
        body: [
          "Many supplement companies offer affiliate programs, referral fees, or product discounts to fitness professionals. The upside: passive income, free product, and added value for clients looking for guidance.",
          "The right way to approach supplements is as an informed recommendation, not a sales pitch. Only recommend products you've personally researched or used. Your credibility is built on trust — one bad recommendation can undermine years of relationship-building.",
          "Be transparent. If you're earning a commission on a product you're recommending, disclose it. Clients respect honesty, and disclosure is often legally required anyway.",
        ],
      },
      {
        title: "Risk vs. Reward",
        body: [
          "The potential income from supplement promotion is real but modest for most trainers. Affiliate commissions typically range from 10-30% of sale price. On a $50 protein powder, that's $5-$15 per unit.",
          "The risk is reputational. If a client has a bad reaction to a product you recommended, they may blame you — regardless of whether it was your fault. If a product is later found to contain banned substances, your association with it becomes a liability.",
          "Ask yourself: would I recommend this product if I wasn't being compensated? If the answer is no, don't recommend it.",
        ],
      },
      {
        title: "Ethics, Legality, and Liability",
        body: [
          "As a personal trainer, your scope of practice does not include medical nutrition therapy. You can discuss general nutrition principles and recommend general wellness supplements, but you cannot prescribe therapeutic nutrition plans or recommend supplements to treat medical conditions.",
          "Recommending specific supplements to clients with medical conditions (diabetes, kidney disease, heart conditions) creates significant legal liability. When in doubt, refer to a registered dietitian.",
          "Stay within your lane. Your value as a trainer comes from movement expertise and behavior change — not from being a supplement store. Protect that value by being conservative and ethical in how you approach this area.",
        ],
      },
    ],
  },
];
