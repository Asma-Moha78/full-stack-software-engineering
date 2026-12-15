
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const myProfile: CohortMember = {
    name: "Asma Mohamed",
    location: "Kakuma, Kenya",
    goals: [
        "Improve my programming skills",
        "Become a full-stack software developer",
        "Build useful projects that solve real problems"
    ]
};

function introduce(member: CohortMember): string {
    return `My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(myProfile));
