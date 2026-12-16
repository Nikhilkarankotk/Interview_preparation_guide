export function attachImplementations(lesson, { pseudocode, java, python, cpp }) {
  lesson.pseudocode = pseudocode;
  lesson.implementations = {
    java: java || lesson.javaCode,
    python,
    cpp,
  };
}
