import { Mail, Linkedin } from "lucide-react";
import { SectionHead } from "../../pages/Home";

const teamMembers = [
  {
    name: "Habiburrehman",
    role: "CEO And Central Chairman Pakistan UPAO ",
    image: "/CEOimg.jpeg",
    desc: "Leading national peace initiatives and youth empowerment programs across Pakistan."
  },
  {
    name: "Brig (R) Azam Effendi",
    role: " Chief Patron UPAO Pakistan",
    image: "/Azam .jpeg",
    desc: "Designs impactful education and community welfare programs nationwide."
  },
  {
    name: "Engineer Jamshed Yousafzai",
    role: " Director UPAO",
    image: "/Jamshed .jpeg",
    desc: "Working with universities and communities to empower the next generation."
  },
  {
    name: "Engineer Abdul Wahab Khan",
    role: " Director UPAO",
    image: "/Abdul Wahab.jpeg",
    desc: "Manages grassroots programs and volunteer initiatives."
  },
  {
    name: " Engineer Basheer Ahmad ",
    role: "Director UPAO",
    image: "/Basheer Ahmad .jpeg",
    desc: "Manages grassroots programs and volunteer initiatives."
  }
];

export default function OurTeam() {
  return (
    <section className="py-20 bg-white">

      <div className="container mx-auto px-4">

        <SectionHead
          badge="Our Leadership"
          title="Meet Our Team"
          subtitle="Dedicated professionals working together to promote peace, unity and development across Pakistan."
        />

        {/* Team Grid */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {teamMembers.map((member, i) => (

            <div
              key={i}
              className="group rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 bg-white"
            >

              {/* Image */}
              <div className="h-[280px] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5 text-center">

                <h3 className="font-bold text-gray-900 text-lg">
                  {member.name}
                </h3>

                <p className="text-sm text-green-700 font-semibold mt-1">
                  {member.role}
                </p>

                <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                  {member.desc}
                </p>

                {/* Social Icons */}
                {/* <div className="flex justify-center gap-4 mt-4">

                  <a
                    href="#"
                    className="text-gray-500 hover:text-green-700 transition"
                  >
                    <Mail size={18} />
                  </a>

                  <a
                    href="#"
                    className="text-gray-500 hover:text-green-700 transition"
                  >
                    <Linkedin size={18} />
                  </a>

                </div> */}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}