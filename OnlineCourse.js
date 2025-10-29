import Course from './Course.js';

class OnlineCourse extends Course {
  constructor(name, duration, isCompleted, hasLiveSessions = true) {
    super(name, duration, isCompleted);
    this._hasLiveSessions = hasLiveSessions;
  }

  get hasLiveSessions() {
    return this._hasLiveSessions;
  }

  set hasLiveSessions(newHasLiveSessions) {
    if (typeof newHasLiveSessions === 'boolean') {
      this._hasLiveSessions = newHasLiveSessions;
    } else {
      console.error("hasLiveSessions must be a boolean.");
    }
  }

  show() {
    super.show(); 
    console.log(`Has Live Sessions: ${this._hasLiveSessions}`);
  }

  static clone(onlineCourse) {
    return new OnlineCourse(onlineCourse.name, onlineCourse.duration, onlineCourse.isCompleted, onlineCourse.hasLiveSessions);
  }

  delete() {
    console.log(`Deleting online course: ${this.name}`);
    for (let key in this) {
      delete this[key];
    }
    Object.setPrototypeOf(this, null);
  }

  copy() {
    return this;
  }
}

export default OnlineCourse;
