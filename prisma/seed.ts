import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const lessons = [
    { title: "Linha Base", layout: "qwerty", difficulty: "beginner", text: "asdf jkl; asdf jkl; fdsa ;lkj fdsa ;lkj" },
    { title: "Vogais", layout: "qwerty", difficulty: "beginner", text: "a e i o u a e i o u ua ue ui uo" },
    { title: "Palavras Simples", layout: "qwerty", difficulty: "beginner", text: "sala fala gala mala lama fama" },
    { title: "Frase do Dia", layout: "qwerty", difficulty: "intermediate", text: "o rato roeu a roupa do rei de roma" },
    { title: "Tecnologia", layout: "qwerty", difficulty: "intermediate", text: "computador teclado monitor software hardware" },
    { title: "Texto Completo", layout: "qwerty", difficulty: "advanced", text: "A digitacao rapida e precisa e uma habilidade essencial no mundo moderno. Pratique todos os dias para melhorar sua velocidade." },
    { title: "Linha Base ABNT2", layout: "abnt2", difficulty: "beginner", text: "asdf jklc asdf jklc fdsa clkj fdsa clkj" },
    { title: "Palavras PT", layout: "abnt2", difficulty: "beginner", text: "cafe pao nao sao acao nacao" },
    { title: "Frase Portuguesa", layout: "abnt2", difficulty: "intermediate", text: "o portugues tem muitos acentos e cedilhas que precisamos aprender" },
    { title: "Texto Avancado", layout: "abnt2", difficulty: "advanced", text: "A lingua portuguesa e rica em variacoes foneticas e ortograficas. Aprender a digita-la corretamente exige pratica constante." },
  ];

  for (const lesson of lessons) {
    await prisma.lesson.create({ data: lesson });
  }

  console.log(`Seed concluido: ${lessons.length} licoes criadas.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
