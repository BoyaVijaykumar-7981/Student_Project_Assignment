import { Component, OnInit } from '@angular/core';
import { StudentService } from '../studentserivce';

@Component({
  selector: 'app-assignment',
  standalone: false,
  styleUrl: './assignment.css',
  templateUrl: './assignment.html',
})
export class Assignment implements OnInit{
  assignmentResult:Map<String,String> = new Map();

  constructor(private StudentService:StudentService){}

  ngOnInit(): void {
    this.getAssignmentResult();
  }

  getAssignmentResult(){
    this.StudentService.getStudentAssignment().subscribe(
      data=>{
        this.assignmentResult = data;
      }
    )
  }
}
