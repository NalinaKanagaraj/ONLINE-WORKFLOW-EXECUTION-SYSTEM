import { createContext, useContext, useState, ReactNode } from 'react';

export interface Module {
  id: number;
  title: string;
  status: 'completed' | 'in-progress' | 'locked';
  duration: string;
  content?: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  dueDate?: string;
  instructor?: string;
  modules: Module[];
}

export interface Request {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  user: { name: string; role: string };
}

interface CourseContextType {
  courses: Course[];
  requests: Request[];
  updateCourseProgress: (courseId: number, moduleId: number) => void;
  approveRequest: (requestId: number) => void;
  rejectRequest: (requestId: number) => void;
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (courseId: number, updates: Partial<Course>) => void;
  getCoursesForStudent: () => Course[];
  selectedCourse: Course | null;
  setSelectedCourse: (course: Course | null) => void;
}

const defaultCourses: Course[] = [
  {
    id: 1,
    title: 'Advanced JavaScript',
    description: 'Deep dive into ES6+, async patterns, and advanced concepts',
    progress: 75,
    totalModules: 12,
    completedModules: 9,
    dueDate: 'Dec 15',
    instructor: 'Dr. Sarah Miller',
    modules: [
      { id: 1, title: 'Introduction to ES6', status: 'completed', duration: '45 min' },
      { id: 2, title: 'Arrow Functions & Destructuring', status: 'completed', duration: '30 min' },
      { id: 3, title: 'Template Literals', status: 'completed', duration: '25 min' },
      { id: 4, title: 'Spread & Rest Operators', status: 'completed', duration: '35 min' },
      { id: 5, title: 'Promises Basics', status: 'completed', duration: '40 min' },
      { id: 6, title: 'Async/Await Deep Dive', status: 'completed', duration: '50 min' },
      { id: 7, title: 'Error Handling in Async', status: 'completed', duration: '30 min' },
      { id: 8, title: 'Modules & Imports', status: 'completed', duration: '35 min' },
      { id: 9, title: 'Classes & Prototypes', status: 'completed', duration: '45 min' },
      { id: 10, title: 'Iterators & Generators', status: 'in-progress', duration: '50 min' },
      { id: 11, title: 'Proxies & Reflect', status: 'locked', duration: '40 min' },
      { id: 12, title: 'Final Assessment', status: 'locked', duration: '60 min' },
    ]
  },
  {
    id: 2,
    title: 'React Fundamentals',
    description: 'Build modern web apps with React, hooks, and state management',
    progress: 40,
    totalModules: 10,
    completedModules: 4,
    dueDate: 'Dec 20',
    instructor: 'Prof. John Davis',
    modules: [
      { id: 1, title: 'React Introduction', status: 'completed', duration: '40 min' },
      { id: 2, title: 'Components & Props', status: 'completed', duration: '55 min' },
      { id: 3, title: 'JSX Deep Dive', status: 'completed', duration: '35 min' },
      { id: 4, title: 'State Basics', status: 'completed', duration: '45 min' },
      { id: 5, title: 'Lifecycle Methods', status: 'in-progress', duration: '50 min' },
      { id: 6, title: 'Hooks Introduction', status: 'locked', duration: '55 min' },
      { id: 7, title: 'useEffect & useContext', status: 'locked', duration: '60 min' },
      { id: 8, title: 'Custom Hooks', status: 'locked', duration: '45 min' },
      { id: 9, title: 'State Management', status: 'locked', duration: '50 min' },
      { id: 10, title: 'Final Project', status: 'locked', duration: '90 min' },
    ]
  },
  {
    id: 3,
    title: 'Node.js Backend',
    description: 'Server-side JavaScript with Express and MongoDB',
    progress: 100,
    totalModules: 8,
    completedModules: 8,
    instructor: 'Dr. Emily Chen',
    modules: [
      { id: 1, title: 'Node.js Basics', status: 'completed', duration: '40 min' },
      { id: 2, title: 'NPM & Package Management', status: 'completed', duration: '30 min' },
      { id: 3, title: 'Express Framework', status: 'completed', duration: '55 min' },
      { id: 4, title: 'Routing & Middleware', status: 'completed', duration: '50 min' },
      { id: 5, title: 'MongoDB Integration', status: 'completed', duration: '60 min' },
      { id: 6, title: 'Authentication & JWT', status: 'completed', duration: '55 min' },
      { id: 7, title: 'RESTful API Design', status: 'completed', duration: '45 min' },
      { id: 8, title: 'Deployment', status: 'completed', duration: '40 min' },
    ]
  },
  {
    id: 4,
    title: 'Database Design',
    description: 'SQL, NoSQL, and database optimization techniques',
    progress: 25,
    totalModules: 8,
    completedModules: 2,
    dueDate: 'Dec 25',
    instructor: 'Prof. Mike Wilson',
    modules: [
      { id: 1, title: 'Database Fundamentals', status: 'completed', duration: '45 min' },
      { id: 2, title: 'SQL Basics', status: 'completed', duration: '50 min' },
      { id: 3, title: 'Advanced SQL Queries', status: 'in-progress', duration: '55 min' },
      { id: 4, title: 'Normalization', status: 'locked', duration: '40 min' },
      { id: 5, title: 'NoSQL Introduction', status: 'locked', duration: '45 min' },
      { id: 6, title: 'MongoDB Deep Dive', status: 'locked', duration: '50 min' },
      { id: 7, title: 'Performance Optimization', status: 'locked', duration: '55 min' },
      { id: 8, title: 'Database Security', status: 'locked', duration: '45 min' },
    ]
  },
  {
    id: 5,
    title: 'Python Basics',
    description: 'Introduction to Python programming language',
    progress: 0,
    totalModules: 10,
    completedModules: 0,
    dueDate: 'Jan 10',
    instructor: 'Dr. Lisa Brown',
    modules: [
      { id: 1, title: 'Python Installation', status: 'locked', duration: '20 min' },
      { id: 2, title: 'Variables & Data Types', status: 'locked', duration: '40 min' },
      { id: 3, title: 'Control Flow', status: 'locked', duration: '45 min' },
      { id: 4, title: 'Functions', status: 'locked', duration: '50 min' },
      { id: 5, title: 'Data Structures', status: 'locked', duration: '55 min' },
      { id: 6, title: 'File Handling', status: 'locked', duration: '35 min' },
      { id: 7, title: 'Object-Oriented Python', status: 'locked', duration: '60 min' },
      { id: 8, title: 'Error Handling', status: 'locked', duration: '40 min' },
      { id: 9, title: 'Modules & Packages', status: 'locked', duration: '45 min' },
      { id: 10, title: 'Final Project', status: 'locked', duration: '90 min' },
    ]
  },
  {
    id: 6,
    title: 'Data Structures',
    description: 'Arrays, linked lists, trees, graphs and algorithms',
    progress: 60,
    totalModules: 15,
    completedModules: 9,
    dueDate: 'Dec 30',
    instructor: 'Prof. Alan Turing',
    modules: [
      { id: 1, title: 'Arrays Basics', status: 'completed', duration: '35 min' },
      { id: 2, title: 'Linked Lists', status: 'completed', duration: '45 min' },
      { id: 3, title: 'Stacks', status: 'completed', duration: '30 min' },
      { id: 4, title: 'Queues', status: 'completed', duration: '30 min' },
      { id: 5, title: 'Hash Tables', status: 'completed', duration: '50 min' },
      { id: 6, title: 'Binary Trees', status: 'completed', duration: '55 min' },
      { id: 7, title: 'BST Operations', status: 'completed', duration: '50 min' },
      { id: 8, title: 'AVL Trees', status: 'completed', duration: '45 min' },
      { id: 9, title: 'Heaps', status: 'completed', duration: '40 min' },
      { id: 10, title: 'Graphs Introduction', status: 'in-progress', duration: '55 min' },
      { id: 11, title: 'Graph Traversal', status: 'locked', duration: '50 min' },
      { id: 12, title: 'Shortest Path', status: 'locked', duration: '55 min' },
      { id: 13, title: 'Minimum Spanning Tree', status: 'locked', duration: '50 min' },
      { id: 14, title: 'Dynamic Programming', status: 'locked', duration: '60 min' },
      { id: 15, title: 'Final Assessment', status: 'locked', duration: '90 min' },
    ]
  },
];

const defaultRequests: Request[] = [
  { id: 1, title: 'Course Completion Request', description: 'John Doe completed Advanced JavaScript module', status: 'pending', date: '2 hours ago', user: { name: 'John Doe', role: 'Student' } },
  { id: 2, title: 'New Teacher Registration', description: 'Jane Smith wants to join as a teacher', status: 'pending', date: '5 hours ago', user: { name: 'Jane Smith', role: 'Teacher' } },
  { id: 3, title: 'Course Assignment', description: 'React Fundamentals assigned to Batch 2024', status: 'pending', date: '1 day ago', user: { name: 'Mike Johnson', role: 'Teacher' } },
  { id: 4, title: 'Module Completion', description: 'Alice Johnson completed React Hooks module', status: 'pending', date: '1 hour ago', user: { name: 'Alice Johnson', role: 'Student' } },
  { id: 5, title: 'Quiz Submission', description: 'Bob Smith submitted JavaScript Arrays quiz', status: 'pending', date: '3 hours ago', user: { name: 'Bob Smith', role: 'Student' } },
];

const CourseContext = createContext<CourseContextType | null>(null);

export function CourseProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(defaultCourses);
  const [requests, setRequests] = useState<Request[]>(defaultRequests);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const updateCourseProgress = (courseId: number, moduleId: number) => {
    setCourses(prev => prev.map(course => {
      if (course.id !== courseId) return course;
      
      const updatedModules = course.modules.map((mod, idx) => {
        if (mod.id === moduleId) {
          return { ...mod, status: 'completed' as const };
        }
        // Unlock next module
        if (idx > 0 && course.modules[idx - 1].id === moduleId && mod.status === 'locked') {
          return { ...mod, status: 'in-progress' as const };
        }
        return mod;
      });
      
      const completedCount = updatedModules.filter(m => m.status === 'completed').length;
      const progress = Math.round((completedCount / updatedModules.length) * 100);
      
      return {
        ...course,
        modules: updatedModules,
        completedModules: completedCount,
        progress,
      };
    }));
  };

  const approveRequest = (requestId: number) => {
    setRequests(prev => prev.map(req =>
      req.id === requestId ? { ...req, status: 'approved' } : req
    ));
  };

  const rejectRequest = (requestId: number) => {
    setRequests(prev => prev.map(req =>
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
  };

  const addCourse = (course: Omit<Course, 'id'>) => {
    setCourses(prev => [...prev, { ...course, id: prev.length + 1 }]);
  };

  const updateCourse = (courseId: number, updates: Partial<Course>) => {
    setCourses(prev => prev.map(course =>
      course.id === courseId ? { ...course, ...updates } : course
    ));
  };

  const getCoursesForStudent = () => courses;

  return (
    <CourseContext.Provider value={{
      courses,
      requests,
      updateCourseProgress,
      approveRequest,
      rejectRequest,
      addCourse,
      updateCourse,
      getCoursesForStudent,
      selectedCourse,
      setSelectedCourse,
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
}
