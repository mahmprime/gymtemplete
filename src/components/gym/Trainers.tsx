import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import trainer4 from "@/assets/trainer-4.jpg";

const Trainers = () => {
  const trainers = [
    {
      name: "James Mitchell",
      specialty: "Strength & Conditioning",
      experience: "10+ Years",
      image: trainer1,
    },
    {
      name: "Sarah Thompson",
      specialty: "HIIT & Weight Loss",
      experience: "8 Years",
      image: trainer2,
    },
    {
      name: "Marcus Cole",
      specialty: "Bodybuilding",
      experience: "12 Years",
      image: trainer3,
    },
    {
      name: "Emma Roberts",
      specialty: "Yoga & Mobility",
      experience: "6 Years",
      image: trainer4,
    },
  ];

  return (
    <section id="trainers" className="section-padding bg-secondary">
      <div className="container-gym">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
            Meet The Team
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase">
            Our <span className="text-primary">Trainers</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, index) => (
            <div key={index} className="trainer-card">
              <img
                src={trainer.image}
                alt={trainer.name}
                className="w-full"
              />
              <div className="trainer-overlay">
                <h3 className="font-heading text-xl font-bold uppercase text-foreground">
                  {trainer.name}
                </h3>
                <p className="text-primary text-sm font-medium">{trainer.specialty}</p>
                <p className="text-muted-foreground text-xs">{trainer.experience} Experience</p>
              </div>
              {/* Always visible info on mobile */}
              <div className="p-4 bg-card lg:hidden">
                <h3 className="font-heading text-lg font-bold uppercase text-foreground">
                  {trainer.name}
                </h3>
                <p className="text-primary text-sm">{trainer.specialty}</p>
                <p className="text-muted-foreground text-xs">{trainer.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
