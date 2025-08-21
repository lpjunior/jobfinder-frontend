import {Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { JobService, Job } from '../../core/services/job.service';

@Component({
  selector: 'app-job-list',
  standalone: false,
  templateUrl: './job-list.html',
  styleUrl: './job-list.css'
})
export class JobList implements OnInit {
  jobs: Job[] = [];

  constructor(private jobService: JobService, private router: Router) {}

  ngOnInit(): void {
    this.jobService.getJobs().subscribe(data => {
      this.jobs = data;
    });
  }

  viewDetails(id: number) {
    this.router.navigate(['/job', id]);
  }
}
