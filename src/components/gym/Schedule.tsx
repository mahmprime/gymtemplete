const Schedule = () => {
  const classes = [
    { name: "HIIT Blast", time: "06:00", days: ["Mon", "Wed", "Fri"], trainer: "Sarah T." },
    { name: "Strength Training", time: "07:30", days: ["Mon", "Tue", "Thu"], trainer: "James M." },
    { name: "Yoga Flow", time: "09:00", days: ["Tue", "Thu", "Sat"], trainer: "Emma R." },
    { name: "Spin Class", time: "12:00", days: ["Mon", "Wed", "Fri"], trainer: "Marcus C." },
    { name: "Boxing Basics", time: "17:00", days: ["Tue", "Thu"], trainer: "James M." },
    { name: "Pump & Tone", time: "18:30", days: ["Mon", "Wed", "Fri"], trainer: "Sarah T." },
    { name: "Evening Yoga", time: "19:30", days: ["Mon", "Thu"], trainer: "Emma R." },
    { name: "Weekend Warriors", time: "10:00", days: ["Sat", "Sun"], trainer: "Marcus C." },
  ];

  const allDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <section id="schedule" className="section-padding bg-secondary">
      <div className="container-gym">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
            Weekly Timetable
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase">
            Class <span className="text-primary">Schedule</span>
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 px-4 text-left font-heading text-sm uppercase tracking-wider text-muted-foreground">
                  Class
                </th>
                <th className="py-4 px-4 text-left font-heading text-sm uppercase tracking-wider text-muted-foreground">
                  Time
                </th>
                {allDays.map((day) => (
                  <th
                    key={day}
                    className="py-4 px-2 text-center font-heading text-sm uppercase tracking-wider text-muted-foreground"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {classes.map((classItem, index) => (
                <tr key={index} className="border-b border-border/50 hover:bg-card/50 transition-colors">
                  <td className="py-4 px-4">
                    <span className="font-heading font-bold text-foreground">{classItem.name}</span>
                    <span className="block text-xs text-muted-foreground">{classItem.trainer}</span>
                  </td>
                  <td className="py-4 px-4 text-primary font-medium">{classItem.time}</td>
                  {allDays.map((day) => (
                    <td key={day} className="py-4 px-2 text-center">
                      {classItem.days.includes(day) ? (
                        <span className="inline-block w-3 h-3 bg-primary rounded-full" />
                      ) : (
                        <span className="inline-block w-3 h-3 bg-border rounded-full" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-8">
          <a href="#book" className="btn-hero-primary inline-flex">
            Book a Class
          </a>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
