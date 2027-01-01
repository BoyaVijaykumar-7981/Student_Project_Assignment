import { Component, OnInit } from '@angular/core';
import { Student } from '../student';
import { StudentService } from '../studentserivce';

@Component({
  selector: 'app-student-list',
  standalone: false,
  styleUrl: './student-list.css',
  templateUrl: './student-list.html',
})
export class StudentList implements OnInit {
  students: Student[] = [];
  maxProjectsPerStudent:any;
  tempNumber:any;
  constructor(private studentService: StudentService) {}

  ngOnInit(): void {  
    this.getAllStudents();
    this.getMaxProjectPerStudent();
  }
  getAllStudents(){
    this.studentService.getStudents().subscribe(students => {
      this.students = students;
    });
  }

  deleteStudent(id: any){
    this.studentService.deleteStudent(id).subscribe((data) => {
      this.getAllStudents();
    });
  }

  getMaxProjectPerStudent(){
    this.studentService.getMaxProjectPerStudent().subscribe(
      data=>{
        this.maxProjectsPerStudent=data
      }
    )
  }

  updateMaxProjectPerStudent(){
    this.studentService.updateMaxProjectPerStudent(this.tempNumber).subscribe(
      data=>{
        this.maxProjectsPerStudent=data
      }
    )
  }

}
