import { Card } from './ui/card';
import HeroImg from '../assets/yasir.jpeg'
const About = () => {
  const skills = [
    'React.js',
    'HTML',
    'CSS',
    'JavaScript',
    'Python',
    'Django',
    'PostgreSQL',
    'SQLite'
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Photo Section */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <img
                  src={HeroImg}
                  alt="Mohammed Yasir"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/20 rounded-full blur-lg animate-pulse"></div>
            </div>
          </div>
          
          <div className="lg:col-span-2 space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am Mohammed Yasir, a passionate Full Stack Developer. I have completed my Full Stack Web Development 
              course at Code Purple Academy - Coimbatore. My skills include React.js, HTML, CSS, JavaScript, Python & Django, 
              PostgreSQL, and SQLite.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I love building applications that not only look great but also provide excellent user experiences. 
              My goal is to create solutions that make a positive impact on people's lives through technology.
            </p>
          </div>
        </div>
        
        <div className="mt-16">
          <div className="grid lg:grid-cols-1 gap-12 items-center">
            <div className="flex justify-center">
            <Card className="p-8 bg-card border-border hover:shadow-lg transition-shadow duration-300 max-w-2xl mx-auto">
              <h3 className="text-xl mb-6 text-center">
                Technical Skills
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-200"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;