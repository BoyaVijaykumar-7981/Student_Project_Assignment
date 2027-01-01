package com.vijay.assignment.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.expression.ExpressionException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vijay.assignment.model.Project;
import com.vijay.assignment.model.Student;
import com.vijay.assignment.repository.ProjectRepository;
import com.vijay.assignment.repository.StudentRepository;

@RestController
@CrossOrigin(origins = "${SPRING_ORIGINS:*}")
@RequestMapping("/students")
public class StudentController {
	
	private static Integer maxProjectsPerStudents = 3;
	
	@Autowired
	private ProjectRepository projectRepository;
	
	@Autowired
	private StudentRepository studentRepository;
	
	@GetMapping("/")
	public ResponseEntity<List<Student>> getAllStudent(){
		return ResponseEntity.ok(studentRepository.findAll());
	}
	
	public Student retriveStudentById(Integer id) {
		return studentRepository.findById(id).orElseThrow(
				()-> new ExpressionException("Student with id "+id+" is not found !")
		);
	}
	
	public Project retriveProjectById(Integer id) {
		return projectRepository.findById(id).orElseThrow(
				()-> new ExpressionException("Project with id "+id+" is not found !")
		);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Student> getStudentById(@PathVariable Integer id){
		return ResponseEntity.of(studentRepository.findById(id));
	}
	
	@PostMapping("/")
	public ResponseEntity<Student> createProject(@RequestBody Student studentDetails){
		Student student = studentRepository.save(studentDetails);
		return ResponseEntity.status(HttpStatus.CREATED).body(student);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Student> updateProject(@PathVariable Integer id , @RequestBody Student studentDetails ){
		Student student = retriveStudentById(id);
		student.setName(studentDetails.getName());
		student.setAverage(studentDetails.getAverage());
		return ResponseEntity.ok(studentRepository.save(student));
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteProject(@PathVariable Integer id){
		Student student = retriveStudentById(id);
		studentRepository.delete(student);
		return  ResponseEntity.ok("Student deleted successfully..!");
	}
	
	@GetMapping("/max_project")
	public ResponseEntity<Integer> getMaxProjectPerStudent(){
		return ResponseEntity.ok(maxProjectsPerStudents);
	}
	
	@PutMapping("/max_project")
	public ResponseEntity<Integer> updateMaxProjectPerStudent(@RequestBody Integer maximumNumber){
		maxProjectsPerStudents = maximumNumber;
		return  ResponseEntity.ok(maximumNumber);
	}
	
	@PostMapping("/{student_id}/projects/{project_id}")
	public ResponseEntity<Student> addProjectToStudent(@PathVariable Integer student_id,@PathVariable Integer project_id){
		Student student = retriveStudentById(student_id);
		Project project = retriveProjectById(project_id);
		for(Project p: student.getProjects()) {
			if(p.getId()==project.getId()){
				return ResponseEntity.status(400).body(student);
			}
		}
		if(student.getProjects().size()>=maxProjectsPerStudents) {
			return ResponseEntity.status(400).body(student);
		}
		student.getProjects().add(project);
		return ResponseEntity.status(HttpStatus.CREATED).body(studentRepository.save(student));
	}
	
	@DeleteMapping("/{student_id}/projects/{project_id}")
	public ResponseEntity<Student> deleteProjectFromStudent(@PathVariable Integer student_id,@PathVariable Integer project_id){
		Student student = retriveStudentById(student_id);
		Project project = retriveProjectById(project_id);
		student.getProjects().remove(project);
		return ResponseEntity.ok(studentRepository.save(student));
	}
	
	@GetMapping("{student_id}/availableprojects")
	public ResponseEntity<List<Project>> getstudentAvailableProjects(@PathVariable Integer student_id){
		Student student = retriveStudentById(student_id);
		List<Project> availableProjects  = new ArrayList<>();
		if(student.getProjects().size()>=maxProjectsPerStudents) {
			return ResponseEntity.ok(availableProjects);
		}
		List<Project> allProjects = projectRepository.findAll();
		
		HashSet<Integer> projectIds = new HashSet<>();
		
		for(Project p : student.getProjects()) {
			projectIds.add(p.getId());
		}
		
		for(Project pro: allProjects) {
			if(!projectIds.contains(pro.getId())) {
				availableProjects.add(pro);
			}
		}
		return ResponseEntity.ok(availableProjects);
	}
	
	@GetMapping("/assignment")
	public ResponseEntity<HashMap<String,String>> assignProjectToStudent(){
		HashMap<String,String> assignList = new HashMap<>();
		HashSet<Integer> projectIds = projectRepository.findAll().stream().map(Project::getId).collect(Collectors.toCollection(HashSet::new));
		List<Student> listStudent = studentRepository.findAll();
		listStudent.sort((Student s1,Student s2)-> Double.compare(s2.getAverage(), s1.getAverage()));
		for(Student s:listStudent) {
			for(Project p : s.getProjects()) {
				if(projectIds.contains(p.getId())) {
					assignList.put(s.getName(), p.getName());
					projectIds.remove(p.getId());
					break;
				}
			}
		}
		return ResponseEntity.ok(assignList);
	}
}
