import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Student } from './student';
import { Observable } from 'rxjs';    
import { Project } from './project';


@Injectable({
  providedIn: 'root'
})
export class StudentService {
    link=environment.BASE_URL + "/students/";
    constructor(private httpClient: HttpClient) {}

    getStudents() : Observable<Student[]> {
        return this.httpClient.get<Student[]>(this.link);
    }

    getStudentById(id: number) : Observable<Student> {
        return this.httpClient.get<Student>(this.link + id);
    }

    addStudent(student: Student) : Observable<Student> {
        return this.httpClient.post<Student>(this.link, student);
    }

    updateStudent(id: number, student: Student) : Observable<Student> {
        return this.httpClient.put<Student>(this.link + id, student);
    }

    deleteStudent(id: number) : Observable<string> {
        return this.httpClient.delete(this.link + id,{responseType: 'text'});
    }

    getAvailableStudentProjects(student_id:any): Observable<Project[]>{
        return this.httpClient.get<Project[]>(this.link+student_id+"/availableprojects");
    }

    addProjectToStudent(student_id:any,project_id:any): Observable<Student>{
        return this.httpClient.post<Student>(this.link+student_id+"/projects/"+project_id,"");
    }

    deleteProjectFromStudent(student_id:any,project_id:any): Observable<Student>{
        return this.httpClient.delete<Student>(this.link+student_id+"/projects/"+project_id);
    }

    getMaxProjectPerStudent(): Observable<Number>{
        return this.httpClient.get<Number>(this.link+"max_project");
    }

    updateMaxProjectPerStudent(val:any): Observable<Number>{
        return this.httpClient.put<Number>(this.link+"max_project",val);
    }

    getStudentAssignment():Observable<Map<String,String>>{
        return this.httpClient.get<Map<String,String>>(this.link+"assignment");
    }
}
