enum StudentStatus {
  Active = "Active",
  Academic_Leave = "Academic_Leave",
  Graduated = "Graduated",
  Expelled = "Expelled",
}

enum CourseType {
  Mandatory = "Mandatory",
  Optional = "Optional",
  Special = "Special",
}

enum Semester {
  First = "First",
  Second = "Second",
}

enum Grade {
  Excellent = 5,
  Good = 4,
  Satisfactory = 3,
  Unsatisfactory = 2,
}

enum Faculty {
  Computer_Science = "Computer_Science",
  Economics = "Economics",
  Law = "Law",
  Engineering = "Engineering",
}

const STUDENT_STATUSES: StudentStatus[] = [
  StudentStatus.Active,
  StudentStatus.Academic_Leave,
  StudentStatus.Graduated,
  StudentStatus.Expelled,
];

const COURSE_TYPES: CourseType[] = [CourseType.Mandatory, CourseType.Optional, CourseType.Special];
const SEMESTERS: Semester[] = [Semester.First, Semester.Second];
const GRADES: Grade[] = [Grade.Excellent, Grade.Good, Grade.Satisfactory, Grade.Unsatisfactory];

const FACULTIES: Faculty[] = [
  Faculty.Computer_Science,
  Faculty.Economics,
  Faculty.Law,
  Faculty.Engineering,
];

interface Student {
  id: number;
  fullName: string;
  faculty: Faculty;
  year: number;
  status: StudentStatus;
  enrollmentDate: Date;
  groupNumber: string;
}

interface Course {
  id: number;
  name: string;
  type: CourseType;
  credits: number;
  semester: Semester;
  faculty: Faculty;
  maxStudents: number;
}

// The task requires enum Grade, so the grade record uses a distinct name to avoid a TypeScript name conflict.
interface GradeRecord {
  studentId: number;
  courseId: number;
  grade: Grade;
  date: Date;
  semester: Semester;
}

type Registration = {
  studentId: number;
  courseId: number;
};

class UniversityManagementSystem {
  private students: Student[] = [];
  private courses: Course[] = [];
  private grades: GradeRecord[] = [];
  private registrations: Registration[] = [];
  private nextStudentId: number = 1;

  public constructor(courses: Course[]) {
    this.courses = courses.filter((course: Course): boolean => this.isValidCourse(course));
  }

  // Enrolls a new student after validating required personal and academic data.
  public enrollStudent(student: Omit<Student, "id">): Student {
    if (!this.isValidStudentInput(student)) {
      throw new Error("Student data is invalid.");
    }

    const enrolledStudent: Student = {
      ...student,
      id: this.nextStudentId,
    };

    this.nextStudentId += 1;
    this.students.push(enrolledStudent);

    return enrolledStudent;
  }

  // Registers an active student for a course if faculty and capacity rules allow it.
  public registerForCourse(studentId: number, courseId: number): void {
    const student: Student = this.getExistingStudent(studentId);
    const course: Course = this.getExistingCourse(courseId);

    if (student.status !== StudentStatus.Active) {
      throw new Error("Only active students can register for courses.");
    }

    if (student.faculty !== course.faculty) {
      throw new Error("Student faculty does not match the course faculty.");
    }

    if (this.isStudentRegistered(studentId, courseId)) {
      throw new Error("Student is already registered for this course.");
    }

    const registeredStudentsCount: number = this.registrations.filter(
      (registration: Registration): boolean => registration.courseId === courseId
    ).length;

    if (registeredStudentsCount >= course.maxStudents) {
      throw new Error("Course has reached the maximum number of students.");
    }

    this.registrations.push({ studentId, courseId });
  }

  // Sets a grade only when the student exists and is registered for the selected course.
  public setGrade(studentId: number, courseId: number, grade: Grade): void {
    const course: Course = this.getExistingCourse(courseId);
    this.getExistingStudent(studentId);

    if (!this.isGradeValue(grade)) {
      throw new Error("Grade value is invalid.");
    }

    if (!this.isStudentRegistered(studentId, courseId)) {
      throw new Error("Cannot set a grade because the student is not registered for this course.");
    }

    const existingGrade: GradeRecord | undefined = this.grades.find(
      (gradeRecord: GradeRecord): boolean =>
        gradeRecord.studentId === studentId && gradeRecord.courseId === courseId
    );

    if (existingGrade) {
      existingGrade.grade = grade;
      existingGrade.date = new Date();
      return;
    }

    this.grades.push({
      studentId,
      courseId,
      grade,
      date: new Date(),
      semester: course.semester,
    });
  }

  // Updates student status using allowed transition rules.
  public updateStudentStatus(studentId: number, newStatus: StudentStatus): void {
    const student: Student = this.getExistingStudent(studentId);

    if (STUDENT_STATUSES.indexOf(newStatus) === -1) {
      throw new Error("Student status is invalid.");
    }

    if (!this.canChangeStatus(student.status, newStatus)) {
      throw new Error(`Cannot change status from ${student.status} to ${newStatus}.`);
    }

    student.status = newStatus;
  }

  // Returns all students that belong to the selected faculty.
  public getStudentsByFaculty(faculty: Faculty): Student[] {
    if (FACULTIES.indexOf(faculty) === -1) {
      return [];
    }

    return this.students.filter((student: Student): boolean => student.faculty === faculty);
  }

  // Returns all grade records for a selected student.
  public getStudentGrades(studentId: number): GradeRecord[] {
    this.getExistingStudent(studentId);

    return this.grades.filter((gradeRecord: GradeRecord): boolean => gradeRecord.studentId === studentId);
  }

  // Returns courses available for the selected faculty and semester.
  public getAvailableCourses(faculty: Faculty, semester: Semester): Course[] {
    if (FACULTIES.indexOf(faculty) === -1 || SEMESTERS.indexOf(semester) === -1) {
      return [];
    }

    return this.courses.filter(
      (course: Course): boolean => course.faculty === faculty && course.semester === semester
    );
  }

  // Calculates the arithmetic average grade for a selected student.
  public calculateAverageGrade(studentId: number): number {
    const studentGrades: GradeRecord[] = this.getStudentGrades(studentId);

    if (studentGrades.length === 0) {
      return 0;
    }

    const total: number = studentGrades.reduce(
      (sum: number, gradeRecord: GradeRecord): number => sum + gradeRecord.grade,
      0
    );

    return Number((total / studentGrades.length).toFixed(2));
  }

  // Returns faculty students who have at least one grade and only excellent grades.
  public getExcellentStudentsByFaculty(faculty: Faculty): Student[] {
    return this.getStudentsByFaculty(faculty).filter((student: Student): boolean => {
      const studentGrades: GradeRecord[] = this.getStudentGrades(student.id);

      return (
        studentGrades.length > 0 &&
        studentGrades.every((gradeRecord: GradeRecord): boolean => gradeRecord.grade === Grade.Excellent)
      );
    });
  }

  private getExistingStudent(studentId: number): Student {
    if (!Number.isInteger(studentId) || studentId <= 0) {
      throw new Error("Student id is invalid.");
    }

    const student: Student | undefined = this.students.find(
      (currentStudent: Student): boolean => currentStudent.id === studentId
    );

    if (!student) {
      throw new Error("Student was not found.");
    }

    return student;
  }

  private getExistingCourse(courseId: number): Course {
    if (!Number.isInteger(courseId) || courseId <= 0) {
      throw new Error("Course id is invalid.");
    }

    const course: Course | undefined = this.courses.find(
      (currentCourse: Course): boolean => currentCourse.id === courseId
    );

    if (!course) {
      throw new Error("Course was not found.");
    }

    return course;
  }

  private isStudentRegistered(studentId: number, courseId: number): boolean {
    return this.registrations.some(
      (registration: Registration): boolean =>
        registration.studentId === studentId && registration.courseId === courseId
    );
  }

  private isValidCourse(course: Course): boolean {
    return (
      Number.isInteger(course.id) &&
      course.id > 0 &&
      course.name.trim().length > 0 &&
      COURSE_TYPES.indexOf(course.type) !== -1 &&
      Number.isFinite(course.credits) &&
      course.credits > 0 &&
      SEMESTERS.indexOf(course.semester) !== -1 &&
      FACULTIES.indexOf(course.faculty) !== -1 &&
      Number.isInteger(course.maxStudents) &&
      course.maxStudents > 0
    );
  }

  private isValidStudentInput(student: Omit<Student, "id">): boolean {
    return (
      student.fullName.trim().length > 0 &&
      FACULTIES.indexOf(student.faculty) !== -1 &&
      Number.isInteger(student.year) &&
      student.year >= 1 &&
      student.year <= 6 &&
      STUDENT_STATUSES.indexOf(student.status) !== -1 &&
      student.enrollmentDate instanceof Date &&
      !Number.isNaN(student.enrollmentDate.getTime()) &&
      student.groupNumber.trim().length > 0
    );
  }

  private isGradeValue(grade: Grade): boolean {
    return GRADES.indexOf(grade) !== -1;
  }

  private canChangeStatus(currentStatus: StudentStatus, newStatus: StudentStatus): boolean {
    const allowedTransitions: Record<StudentStatus, StudentStatus[]> = {
      [StudentStatus.Active]: [
        StudentStatus.Academic_Leave,
        StudentStatus.Graduated,
        StudentStatus.Expelled,
      ],
      [StudentStatus.Academic_Leave]: [StudentStatus.Active, StudentStatus.Expelled],
      [StudentStatus.Graduated]: [],
      [StudentStatus.Expelled]: [],
    };

    return currentStatus === newStatus || allowedTransitions[currentStatus].indexOf(newStatus) !== -1;
  }
}

const universityCourses: Course[] = [
  {
    id: 1,
    name: "TypeScript Fundamentals",
    type: CourseType.Mandatory,
    credits: 5,
    semester: Semester.First,
    faculty: Faculty.Computer_Science,
    maxStudents: 2,
  },
  {
    id: 2,
    name: "Software Architecture",
    type: CourseType.Special,
    credits: 4,
    semester: Semester.Second,
    faculty: Faculty.Computer_Science,
    maxStudents: 20,
  },
  {
    id: 3,
    name: "Macroeconomics",
    type: CourseType.Mandatory,
    credits: 5,
    semester: Semester.First,
    faculty: Faculty.Economics,
    maxStudents: 30,
  },
];

const universitySystem: UniversityManagementSystem = new UniversityManagementSystem(universityCourses);

const firstStudent: Student = universitySystem.enrollStudent({
  fullName: "Anna Kovalenko",
  faculty: Faculty.Computer_Science,
  year: 2,
  status: StudentStatus.Active,
  enrollmentDate: new Date("2024-09-01"),
  groupNumber: "CS-24-1",
});

const secondStudent: Student = universitySystem.enrollStudent({
  fullName: "Bohdan Melnyk",
  faculty: Faculty.Computer_Science,
  year: 2,
  status: StudentStatus.Active,
  enrollmentDate: new Date("2024-09-01"),
  groupNumber: "CS-24-1",
});

universitySystem.registerForCourse(firstStudent.id, 1);
universitySystem.registerForCourse(firstStudent.id, 2);
universitySystem.registerForCourse(secondStudent.id, 1);

universitySystem.setGrade(firstStudent.id, 1, Grade.Excellent);
universitySystem.setGrade(firstStudent.id, 2, Grade.Excellent);
universitySystem.setGrade(secondStudent.id, 1, Grade.Good);
universitySystem.updateStudentStatus(secondStudent.id, StudentStatus.Academic_Leave);

console.log("Computer science students:", universitySystem.getStudentsByFaculty(Faculty.Computer_Science));
console.log("First student grades:", universitySystem.getStudentGrades(firstStudent.id));
console.log("Available first semester CS courses:", universitySystem.getAvailableCourses(Faculty.Computer_Science, Semester.First));
console.log("First student average grade:", universitySystem.calculateAverageGrade(firstStudent.id));
console.log("Excellent CS students:", universitySystem.getExcellentStudentsByFaculty(Faculty.Computer_Science));
