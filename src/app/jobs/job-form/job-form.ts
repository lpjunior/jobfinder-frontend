import {Component, OnInit} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {JobService} from '../../core/services/job.service';
import {Location} from '@angular/common';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-job-form',
  standalone: false,
  templateUrl: './job-form.html',
  styleUrl: './job-form.css'
})
export class JobForm implements OnInit {
  jobForm: FormGroup;
  isEditMode = false;
  jobId?: number;
  redirectTo = [''];

  constructor(
    private location: Location,
    private fb: FormBuilder,
    private jobService: JobService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.jobForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      company: ['', Validators.required],
      location: ['', Validators.required],
      type: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.jobId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode = !!this.jobId;

    if (this.isEditMode) {
      this.jobService.getJobById(this.jobId!).subscribe(job => {
        this.jobForm.patchValue(job);
      });
    }
  }

  onSubmit() {
    if (this.jobForm.invalid) return;


    if (this.isEditMode) {
      this.jobService.updateJob(this.jobId!, this.jobForm.value).subscribe(() => {
        this.snackBar.open('Vaga editada com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(this.redirectTo);
      });
    } else {
      this.jobService.createJob(this.jobForm.value).subscribe(() => {
        this.snackBar.open('Vaga criada com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(this.redirectTo);
      });
    }
  }

  goBack(): void {
    this.router.navigate(this.redirectTo);
  }
}

