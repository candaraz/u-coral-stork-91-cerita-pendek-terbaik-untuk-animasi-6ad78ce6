import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "Matahari dalam Botol" — a short story about Mira, a lighthouse keeper's
// daughter who bottles sunsets, and the stormy night her jars become the light.
const STORY = `Mira menyimpan cahaya matahari terbenam dalam botol kaca. Setiap sore ia berlari ke ujung dermaga, membuka tutup botol, dan membiarkan langit jingga mengalir masuk. "Untuk apa kau simpan cahaya?" tanya ayahnya, penjaga mercusuar. "Untuk malam yang paling gelap," jawab Mira. Malam itu badai datang dan lampu mercusuar padam. Ayah terbaring demam di bawah, tak sanggup memanjat.`;

const STORY_END = ` Mira mengikat keranjang botol di punggungnya dan menaiki tangga besi yang licin. Satu demi satu ia membuka tutupnya. Cahaya jingga meledak dari kaca, menari di antara hujan, dan mercusuar menyala lagi—bukan dari listrik, melainkan dari seratus matahari kecil yang dikumpulkan seorang anak untuk ayahnya.`;

const fullStory = STORY + STORY_END;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), fullStory, "utf8");
