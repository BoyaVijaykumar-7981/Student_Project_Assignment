import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';    
import { Project } from './project';


@Injectable({
  providedIn: 'root'
})
export class ProjectSerivce {
    link=environment.BASE_URL + "/projects/";
    constructor(private httpClient: HttpClient) {}

    getProjects() : Observable<Project[]> {
        return this.httpClient.get<Project[]>(this.link);
    }

    getProjectById(id: number) : Observable<Project> {
        return this.httpClient.get<Project>(this.link + id);
    }

    addProject(project: Project) : Observable<Project> {
        return this.httpClient.post<Project>(this.link, project);
    }

    updateProject(id: number, project: Project) : Observable<Project> {
        return this.httpClient.put<Project>(this.link + id, project);
    }

    deleteProject(id: number) : Observable<string> {
        return this.httpClient.delete(this.link + id,{responseType: 'text'});
    }
}
