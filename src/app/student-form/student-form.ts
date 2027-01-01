import { Component, OnInit } from '@angular/core';
import { Student } from '../student';
import { StudentService } from '../studentserivce';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-student-form',
  standalone: false,
  styleUrl: './student-form.css',
  templateUrl: './student-form.html',
})
export class StudentForm implements OnInit {
  student: Student = new Student("",0,[]);
  isOutOfRange: boolean = false;
  id: number | null = null;

  constructor(private StudentService: StudentService,private router: Router,private activeRouter: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = this.activeRouter.snapshot.params['id'];
    if(this.id){
      this.StudentService.getStudentById(this.id).subscribe({
        next: (data: Student) => {
          this.student = data;
        },
        error: (err: any) => {
          console.error('Error fetching student:', err);
        }
      });
    }
  }

  upsert(){
    const average = Number(this.student.average);
    if (average < 0 || average > 10) {
      this.isOutOfRange = true;
      return;
    }
    const observer={
      next: (data:Student) => {
        this.router.navigate(['/students']);
      },
      error: (err:any) => {
        console.error('Error upserting student:', err);
      },
      complete:() => {
        console.log('Upsert operation completed.');
      }
    };
    if(this.id){
      this.StudentService.updateStudent(this.id, this.student).subscribe(observer);
    } else {
      this.StudentService.addStudent(this.student).subscribe(observer);
    } 
  }
}
