import { db } from './db';
import { categories, paradoxes } from '@shared/schema';

export async function seedCategoriesAndParadoxes() {
  console.log('🌱 Starting categories and paradoxes seeding...');

  // حذف البيانات القديمة
  await db.delete(paradoxes);
  await db.delete(categories);

  // الفئة الأولى: تناقضات الذات (السرد النفسي الداخلي)
  const [selfCategory] = await db.insert(categories).values({
    name: "تناقضات الذات",
    slug: "self",
    description: "السرد النفسي الداخلي - لغة هادئة تحليلية تكشف الاضطراب الداخلي",
    icon: "brain",
    tone: "introspective"
  }).returning();

  const selfParadoxes = [
    { title: "الراحل الحاضر", icon: "ghost" },
    { title: "الصامت الصاخب", icon: "volume-2" },
    { title: "الهادئ الغاضب", icon: "angry" },
    { title: "المتواضع المتكبر", icon: "crown" },
    { title: "الرحيم القاسي", icon: "heart-crack" },
    { title: "الجريء الخائف", icon: "shield-alert" },
    { title: "الطيب المؤذي", icon: "smile" },
    { title: "المتسامح الحاقد", icon: "handshake" },
    { title: "الصادق الماكر", icon: "eye" },
    { title: "المخلص الأناني", icon: "users" },
    { title: "الحنون البارد", icon: "thermometer" },
    { title: "الضعيف القوي", icon: "zap" },
    { title: "الغبي الذكي", icon: "brain" },
    { title: "الواثق المرتبك", icon: "compass" },
    { title: "الهادئ المنفجر", icon: "bomb" },
    { title: "الشجاع الحذر", icon: "shield" }
  ];

  // النص الاستدراجي المتطور للراحل الحاضر (30 صفحة)
  const narrativePages = `🌑 أنت هنا، لكنك لست هنا. جسدك يتحرك، عيناك ترى، لكن روحك... أين روحك؟

👤 تجلس مع من تحب، لكن عقلك يسافر إلى أماكن بعيدة. يتحدثون إليك، وأنت تسمع... لكنك لا تسمع حقًا.

💭 هذا ليس شرودًا عابرًا. إنه حالة وجودية. أنت الراحل الحاضر، الشبح الذي يسكن جسده.

⏳ في كل لحظة تعيشها، هناك جزء منك قد رحل منذ زمن. ربما منذ سنوات، ربما منذ حدث لم تتجاوزه بعد.

🎭 تبتسم، تتحدث، تؤدي دورك... لكن من يمثل هنا؟ هل أنت، أم نسخة آلية منك؟

🌊 في قاع وعيك، يجلس طفل صغير. مجروح، خائف، ينتظر أن تعود إليه. لكنك مشغول بالهرب.

🚪 كل باب تغلقه، كل حوار تتجنبه، كل مشاعر تدفنها... هي خطوة أخرى نحو الغياب.

🪞 تنظر في المرآة وترى وجهك، لكن هل تعرف من ينظر إليك؟ أم أنك أصبحت غريبًا عن نفسك؟

💔 الألم الذي لم تعالجه، أصبح حائطًا يفصلك عن الحاضر. كل موقف تتهرب منه، يزيد سمك الحائط.

🕳️ هناك فراغ في صدرك. تملأه بالعمل، بالمشتتات، بالضجيج... لكنه يبقى فراغًا.

🧩 أنت مثل أحجية مفككة. قطع منك في الماضي، قطع في المستقبل، وما تبقى هنا... مجرد ظل.

🌙 الليل يأتي، والصمت يفضحك. في الظلام، لا يمكنك الهرب من نفسك. الأصوات التي تتجاهلها نهارًا، تصرخ ليلًا.

🎪 تعيش حياتك كأنك في سيرك. تقفز من حلقة لحلقة، لكنك لا تهبط أبدًا. لأن الأرض تعني المواجهة.

🔗 كل علاقة تدخلها، تدخلها بجزء منك فقط. الجزء الآخر محبوس في قصص قديمة لم تُروى.

🌪️ في رأسك عاصفة دائمة. أفكار تدور، مشاعر مكبوتة، ذكريات تطاردك. والخوف... الخوف من أن تتوقف وتشعر.

🎨 حياتك لوحة رسمها آخرون. الألوان التي اختاروها، الخطوط التي فرضوها، والآن أنت تعيش داخل لوحة لا تشبهك.

⚓ أين مرساك؟ أين النقطة التي تقول "هنا أنا"؟ لقد فقدتها منذ زمن، وأصبحت تطفو بلا وجهة.

🔥 الغضب الذي لم تعبر عنه، يحترق في الداخل. ببطء، بصمت، يأكلك من الداخل دون أن تنتبه.

🌱 كان هناك وقت شعرت فيه بكل شيء. كنت حيًا، نابضًا. لكن الألم علمك أن تُخدر نفسك.

🎭 أنت ممثل بارع في مسرحية حياتك. تحفظ النص، تؤدي الدور، لكن الممثل الحقيقي... مختبئ خلف الكواليس.

🌉 هناك جسر بينك وبين نفسك. لكنه مقطوع. كل خطوة نحو العبور، تشعرك بالخطر. فتعود.

🧠 عقلك الباطني يحتفظ بكل شيء. كل كلمة لم تقلها، كل دمعة لم تذرفها، كل صرخة كتمتها.

💎 تحت كل هذه الطبقات من الحماية، يوجد أنت الحقيقي. نقي، صادق، جميل. لكنك نسيت الطريق إليه.

🌓 نصفك في الضوء، ينجز، يبتسم، يعمل. ونصفك في الظلام، يبكي، يصرخ، ينتظر أن تلتفت إليه.

🔮 المستقبل الذي تخطط له، يُبنى على أساس متصدع. لأنك لم تعالج ماضيك، ولست حاضرًا في حاضرك.

🎪 كل يوم جديد، نفس العرض. نفس القناع، نفس الدور، نفس الهروب. ومع ذلك، تتوقع نتائج مختلفة.

🌊 المشاعر المكبوتة مثل الماء خلف السد. كلما زاد الضغط، كلما اقتربت اللحظة التي سينهار فيها كل شيء.

🕊️ الحرية التي تبحث عنها، ليست في الخارج. إنها في أن تعود إلى نفسك، أن تحضر، أن تكون هنا... الآن.

💫 اللحظة التي تقرر فيها أن تتوقف عن الهروب، ستكون اللحظة الأصعب... والأجمل. لأنها بداية العودة إلى البيت.

🌟 البيت الذي لم تعرف أنك تركته. البيت الذي هو أنت.`;

  for (const { title, icon } of selfParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في دهاليز النفس: ${title}`,
      categoryId: selfCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: title === "الراحل الحاضر" ? narrativePages : `في عمق الذات، يتجلى ${title}، حيث تتصارع الأقنعة وتتناقض الحقائق الداخلية.`,
      heroAssetUrl: icon,
      illustrationUrl: null,
    });
  }

  // الفئة الثانية: تناقضات الفكر والإدراك
  const [thoughtCategory] = await db.insert(categories).values({
    name: "تناقضات الفكر والإدراك",
    slug: "thought",
    description: "السرد الفلسفي التأملي - لغة فكرية عميقة تعتمد على المفارقة العقلية",
    icon: "lightbulb",
    tone: "reflective"
  }).returning();

  const thoughtParadoxes = [
    { title: "العاقل المجنون", icon: "brain-circuit" },
    { title: "الفيلسوف الضائع", icon: "map" },
    { title: "المفكر الهادم", icon: "hammer" },
    { title: "الحكيم الطائش", icon: "scroll" },
    { title: "المتفائل الكئيب", icon: "sun-moon" },
    { title: "الواقعي الحالم", icon: "cloud" },
    { title: "الباحث التائه", icon: "search" },
    { title: "العارف الجاهل", icon: "book-open" },
    { title: "المثقف الفارغ", icon: "book" },
    { title: "المتبصّر الأعمى", icon: "eye-off" },
    { title: "الحالم الواعي", icon: "moon" },
    { title: "المنطقي العاطفي", icon: "heart" },
    { title: "الناقد المنخدع", icon: "message-circle" },
    { title: "المتدين الفاسق", icon: "flame" },
    { title: "النقي الملوث", icon: "droplet" }
  ];

  for (const { title, icon } of thoughtParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في متاهات العقل: ${title}`,
      categoryId: thoughtCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في دهاليز الفكر، يتجلى ${title}، حيث تتصادم الأفكار وتتناقض الحقائق.`,
      heroAssetUrl: icon,
      illustrationUrl: null,
    });
  }

  // الفئة الثالثة: تناقضات العلاقات والتفاعل الاجتماعي
  const [socialCategory] = await db.insert(categories).values({
    name: "تناقضات العلاقات",
    slug: "social",
    description: "السرد الاجتماعي الساخر - واقعي نقدي مليء بالمفارقات اليومية",
    icon: "users",
    tone: "social-behavioral"
  }).returning();

  const socialParadoxes = [
    { title: "الودود البارد", icon: "snowflake" },
    { title: "الصديق العابر", icon: "footprints" },
    { title: "المحب اللامبالي", icon: "heart-off" },
    { title: "المستمع الأناني", icon: "ear" },
    { title: "المتعاون المستغل", icon: "handshake" },
    { title: "المسالم المسيطر", icon: "user-check" },
    { title: "المبتسم الكاره", icon: "smile" },
    { title: "المتعاطف القاسي", icon: "hand-heart" },
    { title: "الناصح الحاسد", icon: "message-square" },
    { title: "اللطيف العدواني", icon: "swords" },
    { title: "الحامي المدمر", icon: "shield-off" },
    { title: "المنقذ المتعب", icon: "life-buoy" },
    { title: "القريب البعيد", icon: "move" },
    { title: "المخلص المتقلب", icon: "wind" },
    { title: "الداعم الهادم", icon: "pillar" }
  ];

  for (const { title, icon } of socialParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في مسرح العلاقات: ${title}`,
      categoryId: socialCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في عالم التفاعل الإنساني، يظهر ${title}، حيث تتضارب النوايا وتتناقض الأفعال.`,
      heroAssetUrl: icon,
      illustrationUrl: null,
    });
  }

  // الفئة الرابعة: تناقضات الطموح والقوة
  const [ambitionCategory] = await db.insert(categories).values({
    name: "تناقضات الطموح والقوة",
    slug: "ambition",
    description: "السرد التحفيزي المظلم - نغمة قيادية ملهمة بواقعية مؤلمة",
    icon: "trophy",
    tone: "dark-motivational"
  }).returning();

  const ambitionParadoxes = [
    { title: "القائد التابع", icon: "flag" },
    { title: "المنتصر المنهزم", icon: "award" },
    { title: "الغني الفقير", icon: "wallet" },
    { title: "الناجح الفارغ", icon: "target" },
    { title: "المبدع المنسوخ", icon: "copy" },
    { title: "المجتهد العاجز", icon: "briefcase" },
    { title: "الطموح المرهق", icon: "trending-up" },
    { title: "المستقل المعتمد", icon: "anchor" },
    { title: "المنتج المستهلك", icon: "recycle" },
    { title: "المتفوّق المتردد", icon: "medal" },
    { title: "الواثق المهزوز", icon: "mountain" },
    { title: "القوي الهشّ", icon: "dumbbell" },
    { title: "المتحكم المقيّد", icon: "lock" },
    { title: "الثائر الهادئ", icon: "flame" },
    { title: "الملهم المنطفئ", icon: "lightbulb-off" }
  ];

  for (const { title, icon } of ambitionParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في معركة النجاح: ${title}`,
      categoryId: ambitionCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في ساحة الطموح، يتجلى ${title}، حيث النجاح والفشل وجهان لعملة واحدة.`,
      heroAssetUrl: icon,
      illustrationUrl: null,
    });
  }

  // الفئة الخامسة: تناقضات الزمن والهوية
  const [timeCategory] = await db.insert(categories).values({
    name: "تناقضات الزمن والهوية",
    slug: "time",
    description: "السرد الوجودي الحالم - لغوي شاعري يخلط بين الواقع والذاكرة",
    icon: "clock",
    tone: "poetic-existential"
  }).returning();

  const timeParadoxes = [
    { title: "الحاضر الغائب", icon: "calendar" },
    { title: "الجديد القديم", icon: "refresh-ccw" },
    { title: "الطفل الحكيم", icon: "baby" },
    { title: "الشيخ الحالم", icon: "hourglass" },
    { title: "المتغير الثابت", icon: "shuffle" },
    { title: "الراحل الحاضر", icon: "ghost" },
    { title: "القادم الراحل", icon: "arrow-right-left" },
    { title: "البعيد القريب", icon: "radar" },
    { title: "الميت الحي", icon: "activity" },
    { title: "العابر الخالد", icon: "infinity" },
    { title: "الذاكر الناسي", icon: "archive" },
    { title: "الواقف المتحرك", icon: "pause" },
    { title: "المستيقظ النائم", icon: "moon-star" },
    { title: "الزائل الأبدي", icon: "timer" },
    { title: "العائد المختلف", icon: "repeat" }
  ];

  for (const { title, icon } of timeParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في نهر الزمن: ${title}`,
      categoryId: timeCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في لحظات الوجود، يظهر ${title}، حيث يتداخل الماضي بالحاضر والمستقبل.`,
      heroAssetUrl: icon,
      illustrationUrl: null,
    });
  }

  // الفئة السادسة: تناقضات الروح والمشاعر
  const [emotionCategory] = await db.insert(categories).values({
    name: "تناقضات الروح والمشاعر",
    slug: "emotion",
    description: "السرد العاطفي الغامض - يعتمد على الحواس والعاطفة المكبوتة",
    icon: "heart",
    tone: "emotional-psychological"
  }).returning();

  const emotionParadoxes = [
    { title: "المحب الكاره", icon: "heart-handshake" },
    { title: "الوديع الغاضب", icon: "cloud-lightning" },
    { title: "المشتاق المنطفئ", icon: "sparkle" },
    { title: "المخلص الخائن", icon: "key" },
    { title: "العطوف المنتقم", icon: "flower" },
    { title: "الصابر الناقم", icon: "timer-off" },
    { title: "المتفائل المهزوم", icon: "sunrise" },
    { title: "الهادئ الثائر", icon: "waves" },
    { title: "السعيد الحزين", icon: "laugh" },
    { title: "النقي الغامض", icon: "sparkles" },
    { title: "الراضي الساخط", icon: "frown" },
    { title: "الحنون المتحجر", icon: "feather" },
    { title: "النبيل الماكر", icon: "crown" },
    { title: "المحترم المنحرف", icon: "badge" },
    { title: "العاشق الهادئ", icon: "heart-pulse" }
  ];

  for (const { title, icon } of emotionParadoxes) {
    await db.insert(paradoxes).values({
      title,
      slug: title.replace(/\s+/g, '-'),
      subtitle: `في عالم المشاعر: ${title}`,
      categoryId: emotionCategory.id,
      draft: false,
      intensity: Math.floor(Math.random() * 3) + 3,
      narrative: `في أعماق الروح، يسكن ${title}، حيث تتشابك المشاعر وتتناقض الأحاسيس.`,
      heroAssetUrl: icon,
      illustrationUrl: null,
    });
  }

  console.log('✅ Categories and paradoxes seeded successfully!');
  console.log(`📊 Total: ${await db.query.categories.findMany().then(c => c.length)} categories, ${await db.query.paradoxes.findMany().then(p => p.length)} paradoxes`);
}

// تشغيل السكريبت مباشرة عند استخدام tsx
if (import.meta.url === `file://${process.argv[1]}`) {
  seedCategoriesAndParadoxes().catch(console.error);
}