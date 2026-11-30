import { useState } from "react";
import { courses } from "./data/courses";
import { CourseSearch } from "./components/CourseSearch";
import { CourseStatus } from "./components/CourseStatus";
import { CourseList } from "./components/CourseList";

export function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [registeredCourseId, setRegisteredCourseId] = useState(null);

    const filteredCourses = courses.filter((course) =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase().trim()),
    );

    const registeredCourse = courses.find((c) => c.id === registeredCourseId);

    const handleRegister = (courseId) => {
        setRegisteredCourseId(courseId);
    };

    return (
        <div className="min-h-screen bg-background text-foreground py-10 px-4">
            <main className="max-w-4xl mx-auto space-y-8">
                <header className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 text-primary mb-2">
                        <i className="fa-solid fa-graduation-cap text-2xl"></i>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Danh mục khóa học
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        Khám phá và đăng ký các khóa học lập trình chất lượng
                        cao
                    </p>
                </header>

                <CourseSearch
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                />

                <CourseStatus registeredCourse={registeredCourse} />

                <CourseList
                    courses={filteredCourses}
                    registeredCourseId={registeredCourseId}
                    onRegister={handleRegister}
                />
            </main>
        </div>
    );
}

export default App;
