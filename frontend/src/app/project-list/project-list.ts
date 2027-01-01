import { Component, OnInit } from '@angular/core';
import { Project } from '../project';
import { ProjectSerivce } from '../projectservice';

@Component({
  selector: 'app-project-list',
  standalone: false,
  styleUrl: './project-list.css',
  templateUrl: './project-list.html',
})
export class ProjectList implements OnInit {
  projects:Project[]=[]
  project:Project=new Project("");

  constructor(private projectService:ProjectSerivce){}
  ngOnInit(): void {
    this.getAllProjects();
  }

  getAllProjects(){
    return this.projectService.getProjects().subscribe(
      data=>{
        this.projects=data;``
      }
    )
  }

  addProject(){
    return this.projectService.addProject(this.project).subscribe(
      data=>{
        this.getAllProjects()
        this.project.name=""
      }
    )
  }

  deleteProject(id:any){
    return this.projectService.deleteProject(id).subscribe(
      data=>{
        this.getAllProjects()
      }
    )
  }
}
