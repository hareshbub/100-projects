/*
 * 100 Projects — data schema
 * Classic scripts are used (no ES modules) so the platform works when opened
 * directly from the filesystem as well as from any static web server.
 */
(function () {
  'use strict';

  const registry = {
    departments: [],
    projects: [],
    addDepartment(department) {
      if (this.departments.some((item) => item.id === department.id)) {
        throw new Error('Duplicate department id: ' + department.id);
      }
      department.index = this.departments.length + 1;
      this.departments.push(department);
    },
    addProjects(departmentId, projects) {
      const department = this.departments.find((item) => item.id === departmentId);
      if (!department) throw new Error('Unknown department: ' + departmentId);
      if (!Array.isArray(projects) || projects.length !== 10) {
        throw new Error(department.name + ' must contain exactly 10 projects.');
      }
      projects.forEach((project) => {
        if (this.projects.some((item) => item.id === project.id)) {
          throw new Error('Duplicate project id: ' + project.id);
        }
        project.deptId = departmentId;
        project.number = this.projects.length + 1;
        this.projects.push(project);
      });
    }
  };

  /**
   * Concise record helpers keep the project catalogue readable.
   * C = concept / technology entry:
   *   name, what it is, why it matters here, where it is used in the real world.
   */
  window.C = function concept(name, what, why, realWorld) {
    return { name, what, why, realWorld };
  };
  window.HundredProjects = registry;
})();
