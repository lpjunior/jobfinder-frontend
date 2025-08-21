import { Component, OnInit } from '@angular/core';
import { Job, JobService } from '../../core/services/job.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Location } from '@angular/common';

@Component({
  selector: 'app-job-detail',
  standalone: false,
  templateUrl: './job-detail.html',
  styleUrl: './job-detail.css'
})
export class JobDetail implements OnInit {
  job?: Job;
  jobId?: number;

  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private router: Router,
    private jobService: JobService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.jobId = Number(this.route.snapshot.paramMap.get('id'));
    this.jobService.getJobById(this.jobId).subscribe(data => {
      this.job = data;
    });
  }

  goBack(): void {
    this.location.back();
  }

  confirmDelete() {
    const dialog = confirm('Tem certeza que deseja excluir esta vaga?'); // pode substituir por MatDialog depois
    if (dialog) {
      this.jobService.deleteJob(this.jobId!).subscribe(() => {
        this.snackBar.open('Vaga excluída com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(['']);
      });
    }
  }
}
