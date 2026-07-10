import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProjectService } from '../../../core/services/project-service';

@Component({
  selector: 'app-project-list-component',
  imports: [CommonModule],
  templateUrl: './project-list-component.html',
  styleUrl: './project-list-component.scss',
})
export class ProjectListComponent {
  projectService = inject(ProjectService);

  ngOnInit() {
    this.projectService.loadProjects();
  }

  onDelete(id: string): void {
    this.projectService.deleteProject(id);
  }
}
