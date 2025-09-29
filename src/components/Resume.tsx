import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Download, Award, Briefcase, GraduationCap } from 'lucide-react';

const Resume = () => {
  const experiences = [
  {
    title: 'Developer Intern',
    company: 'Vimic Technology',
    period: '2025 Aug - 2025 Sep',
    location: 'Comibatore, Tamil Nadu',
    description: `Worked on Vijay Connect – a taxi booking application with modules for customers, drivers, 
    and admin. Developed frontend components, assisted in backend development using Python.`
  }
];

const education = [
  {
    degree: 'Bachelor of Commerce with Computer Applications',
    institution: 'NIFT-TEA College of Knitwear Fashion',
    location: 'Tirupur, Tamil Nadu',
    period: '2022 - 2025 (Expected)',
    description: 'Affiliated with Bharathiar University, Coimbatore.'
  }
];

const certifications = [
  'Full Stack Development - Code Purple Academy',
  'Front End Development Libraries – FreeCodeCamp'
];


  return (
    <section id="resume" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Resume
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Download my resume to learn more about my experience and qualifications.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Experience */}
          <Card className="bg-card border-border hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-primary" />
                <span>Experience</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {experiences.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary/20 pl-4">
                  <h4 className="text-primary">{exp.title}</h4>
                  <p className="text-sm text-muted-foreground">{exp.company} • {exp.period}</p>
                  <p className="text-sm mt-2">{exp.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          
          {/* Education */}
          <Card className="bg-card border-border hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <span>Education</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-primary/20 pl-4">
                  <h4 className="text-primary">{edu.degree}</h4>
                  <p className="text-sm text-muted-foreground">{edu.institution}, {edu.location}</p>
                  <p className="text-sm text-muted-foreground">{edu.period}</p>
                  <p className="text-sm mt-2">{edu.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          
          {/* Certifications */}
          <Card className="bg-card border-border hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-primary" />
                <span>Certifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">{cert}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
        
        {/* Download & View Buttons */}
        <div className="text-center flex flex-col sm:flex-row justify-center gap-4">
          {/* View Resume */}
          <a 
            href="/Yasir Resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Download className="w-5 h-5 mr-2" />
              View Resume
            </Button>
          </a>

          {/* Download Resume */}
          <a 
            href="/Yasir Resume.pdf" 
            download="Mohammed_Yasir_Resume.pdf"
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Resume.
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
