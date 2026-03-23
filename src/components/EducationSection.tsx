import Lanyard from './lanyard';
import SectionBlock from './SectionBlock';
import Bg from '../../public/images/paper-texture.png';

const education = [
  {
    degree: 'B.E. Computer Science and Engineering',
    school: 'Bannari Amman Institute of Technology',
    year: '2022 – 2026 (Pursuing)',
  },
  {
    degree: 'Higher Secondary (HSC)',
    school: 'Laurel Matric Hr Sec School, Coimbatore',
    year: 'Completed',
  },
  {
    degree: 'Secondary School (SSLC)',
    school: 'Laurel Matric Hr Sec School, Coimbatore',
    year: 'Completed',
  },
];

const EducationSection = () => (
  <div className="overflow-hidden relative"  
  style={{
    backgroundImage: `url(${Bg})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPositionY:0
  }}>
    <div className='bg-gradient-to-b from-background via-gray-50 to-transparent h-10 w-full absolute top-0 z-10'></div>
    <div className='flex'>
    <div className="pl-[30px] w-[80%] -mt-5">
      <SectionBlock id="education" title="Education" >
        <div className="space-y-10">
          {education.map((item) => (
            <div
              key={item.degree}
              className="border-l-2 border-black/10 pl-6 py-2 hover:border-black transition-colors duration-300"
            >
              <h3 className="text-base md:text-lg font-bold text-foreground">
                {item.degree}
              </h3>
              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 mt-2">
                <span className="text-sm font-medium text-foreground">
                  {item.school}
                </span>
                <span className="hidden md:inline text-foreground/20">•</span>
                <span className="font-mono text-xs text-foreground/60">
                  {item.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>
    </div>
    <div
      className="relative mt-[-95px] rounded-xl w-full h-full hidden lg:block"
    >
      <div className="w-full h-full">
        <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} fov={30} />
      </div>
    </div>
    </div>
  </div>
);

export default EducationSection;
