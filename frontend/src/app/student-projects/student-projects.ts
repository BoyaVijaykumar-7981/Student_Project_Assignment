import { Component, OnInit } from '@angular/core';
import { Student } from '../student';
import { Project } from '../project';
import { StudentService } from '../studentserivce';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-student-projects',
  standalone: false,
  styleUrl: './student-projects.css',
  templateUrl: './student-projects.html',
})
export class StudentProjects implements OnInit{
  student:Student=new Student("",0,[])
  availableProjects: Project[] = [];
  projectId:any;

  constructor(private StudentService: StudentService, private activeRoute : ActivatedRoute){}

  ngOnInit(): void {
    this.student.id = this.activeRoute.snapshot.params["id"]
    this.getStudentById()
    this.getStudentAvailableProject()
  }

  getStudentById(){
    this.StudentService.getStudentById(Number(this.student.id)).subscribe(
      (data)=>{
        this.student=data
      }
    );
  }

  getStudentAvailableProject(){
    this.StudentService.getAvailableStudentProjects(this.student.id).subscribe(
      data=>{
        this.availableProjects=data;
      }
    )
  }

  refreshPage(){
    this.getStudentById()
    this.getStudentAvailableProject()
  }

  addProject(){
    this.StudentService.addProjectToStudent(this.student.id,this.projectId).subscribe(
      data=>{
        this.refreshPage()
      }
    )
  }

  deleteProject(project_id:any){
    this.StudentService.deleteProjectFromStudent(this.student.id,project_id).subscribe(
      data=>{
        this.refreshPage()
      }
    )
  }
}
