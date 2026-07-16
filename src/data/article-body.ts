import type { ArticleBlock, InlineSpan } from "@/types/article";

const para = (text: string): ArticleBlock => ({
  type: "paragraph",
  spans: [{ text }],
});

const item = (text: string): InlineSpan[] => [{ text }];

/*  Placeholder body shared by every article for now — it mirrors the Figma article. */
export const sampleArticleBody: ArticleBlock[] = [
  para(
    "Cultural movements have been a driving force behind societal change for centuries, but in today's globally connected world, their influence has grown stronger and more immediate. These movements, ranging from social justice initiatives to environmental campaigns and digital innovations, shape not only individual beliefs but also entire communities and industries. The growing awareness and advocacy surrounding these causes highlight a societal shift toward inclusivity, diversity, and sustainability principles that are increasingly guiding the evolution of modern society.",
  ),
  para(
    "One of the most prominent cultural movements in recent years has been the call for social justice and equality. This movement has manifested in multiple forms, from the fight for gender equality and racial justice to the push for LGBTQ+ rights and workplace inclusivity. As a result, companies, organizations, and even governments have been compelled to reconsider their practices and policies. Many businesses are implementing diversity and inclusion programs, and several organizations are actively working to close pay gaps, ensure fair representation, and create safe spaces for marginalized groups. The influence of these efforts is apparent not only in the corporate world but also in entertainment, education, and media, where diverse representation and authentic storytelling are now priorities.",
  ),
  para(
    "Environmental movements are another powerful force reshaping contemporary society. From climate change activism to sustainable agriculture, people around the world are uniting to address environmental challenges. This push for sustainability is not only affecting consumer behavior—where eco-friendly products and services are now highly valued—but is also prompting entire industries to innovate. Many companies are investing in renewable energy, adopting zero-waste policies, and striving to reduce their carbon footprint. Governments are also beginning to prioritize green policies, influenced by grassroots activism and the urgency of global warming. These environmental movements emphasize the need for both immediate and long-term changes to protect the planet and its resources, encouraging individuals and corporations alike to rethink their environmental impact.",
  ),
  para(
    "The rise of digital culture and technology-driven movements has further transformed how people engage with one another and participate in cultural shifts. Social media platforms have become powerful tools for awareness, allowing messages to spread quickly and widely. Hashtags, viral campaigns, and online communities have enabled people to rally around common causes, from human rights to political reform. This digital connectivity has not only broadened the reach of cultural movements but has also allowed individuals to play a more active role in social change. People can now share resources, organize events, and foster a global sense of community, bringing together individuals from different backgrounds and regions in pursuit of shared goals.",
  ),
  para(
    "At the same time, cultural movements have left a significant impact on the arts and media industries. As awareness grows around issues like representation, mental health, and inclusivity, artists and creators are using their work to reflect these themes. From movies and television shows that tackle difficult social topics to literature that challenges traditional norms, art has become a medium through which societal issues are discussed and understood. Artists are pushing for stories that reflect a wide range of human experiences, highlighting voices and narratives that have often been overlooked. This trend is not only expanding the scope of artistic expression but is also encouraging audiences to consider diverse perspectives and engage in meaningful conversations about identity, equity, and empathy.",
  ),
  para(
    "Education systems are also evolving in response to cultural movements. Schools and universities are gradually incorporating lessons on topics such as climate change, mental health, and social justice, equipping students with the knowledge and skills they need to navigate a rapidly changing world. Many educational institutions are moving away from traditional, rigid curriculums to more dynamic approaches that encourage critical thinking and awareness of global issues. These changes are preparing younger generations to be not only knowledgeable but also empathetic and socially conscious, fostering a new wave of leaders who value progress, inclusivity, and sustainability.",
  ),
  para("The effects of cultural movements can be summarized as follows:"),
  {
    type: "list",
    items: [
      item(
        "Social justice movements are influencing business practices, encouraging inclusivity, fair representation, and equality in various sectors.",
      ),
      item(
        "Environmental activism is driving industries toward sustainable practices, emphasizing green energy, waste reduction, and climate-conscious decision-making.",
      ),
      item(
        "Digital connectivity has transformed how cultural movements spread, enabling individuals to participate in and support global causes through online platforms.",
      ),
      item(
        "Arts and media are increasingly highlighting diverse perspectives, using storytelling to address complex societal issues and foster empathy.",
      ),
      item(
        "Educational reforms are embedding critical social issues into curriculums, preparing future generations to approach the world with a socially and environmentally aware mindset.",
      ),
    ],
  },
  para(
    "These cultural movements underscore the importance of collective action, demonstrating that significant change is possible when individuals and communities work together toward common goals. As we face global challenges, from environmental crises to social inequalities, the role of cultural movements in shaping our future becomes increasingly vital. These movements not only advocate for progress but also provide a roadmap for building a more inclusive, compassionate, and resilient society.",
  ),
  para(
    "Looking ahead, the continued influence of cultural movements will likely shape new trends and priorities across various aspects of life. Future innovations in technology, shifts in political policies, and even changes in everyday social interactions will all be informed by the growing awareness and aspirations that these movements represent. In many ways, cultural movements reflect humanity's collective journey toward a more just and equitable world, inspiring individuals to rethink their roles and contributions within their communities and beyond.",
  ),
  para(
    "By examining and understanding these movements, we gain insight into the forces that drive modern society, encouraging us to participate in positive change and to embrace values that reflect a shared vision for a brighter future.",
  ),
];
