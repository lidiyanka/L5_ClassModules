class Course {
    #duration = 0;
    title = '';
    #isAdvanced = false;
    constructor(duration, title, isAdvanced) {
        this.duration = duration;
        this.title = title;
        this.isAdvanced = isAdvanced;
    }

    
get duration() {
    return this._duration;
}
set duration(value) {
    this._duration = value;
}
get isAdvanced() {
    return this._isAdvanced;
}
set isAdvanced(value) {
    this._isAdvanced = value;
}


upgradeToAdvanced() {
    this._isAdvanced = true;
}

    static clone(courseInstance) {
        return new Course(courseInstance.duration, courseInstance.title, courseInstance.isAdvanced);
    }

    show() {
        console.log(`Title: ${this.title}, Duration: ${this.duration}h, Advanced Level: ${this.isAdvanced}`);
    }

    delete() {
        this.duration = undefined;
        this.title = undefined;
        this.isAdvanced = undefined;
    }

    copy() {
        return this;
    }}
