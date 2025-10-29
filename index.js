import OnlineCourse from './OnlineCourse.js';

const courses = [
  new OnlineCourse("Основы JavaScript", 30, false, true),   
  new OnlineCourse("Создание приложений", 50, true, false)
];

courses.forEach(course => course.show()); 




