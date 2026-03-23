import SectionBlock from './SectionBlock';
import AnimatedAvatar from './AnimatedAvatar';
import { BookOpen } from 'lucide-react';

const AboutSection = () => (
  <SectionBlock id="about" title="About me">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
      <AnimatedAvatar />
      <div className="flex-1">
      <p className="body-text max-w-2xl">
  I'm a passionate full-stack developer currently focused on building
  scalable and high-performance web applications. With a strong foundation
  in React and modern frontend technologies, I enjoy crafting clean,
  responsive, and user-centric interfaces.
</p>

<p className="body-text max-w-2xl mt-6">
  Alongside frontend development, I actively explore backend systems,
  working with APIs, authentication, databases, and real-world project
  architectures. My goal is to become a complete developer who can design
  and build end-to-end solutions efficiently.
</p>

<p className="body-text max-w-2xl mt-6 mb-8">
  I have solved 300+ problems on LeetCode, which has strengthened my
  problem-solving skills and deepened my understanding of data structures
  and algorithms. I enjoy tackling challenges and continuously improving
  my logical thinking.
</p>
      </div>
    </div>
  </SectionBlock>
);

export default AboutSection;
