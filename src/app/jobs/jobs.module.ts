import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule }     from '@angular/material/input';
import { MatSelectModule }    from '@angular/material/select';
import { MatButtonModule }    from '@angular/material/button';
import { MatIconModule }      from '@angular/material/icon';
import { MatCardModule }      from '@angular/material/card';
import { MatOptionModule }    from '@angular/material/core';

import { JobForm } from './job-form/job-form';
import { JobList } from './job-list/job-list';
import { JobDetail } from './job-detail/job-detail';
import {MatListModule} from '@angular/material/list';
import {RouterModule} from '@angular/router';

@NgModule({
  declarations: [
    JobForm,
    JobList,
    JobDetail
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,

    // Angular Material
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatOptionModule,
    MatListModule,
  ],
  exports: [
    JobForm,
    JobList,
    JobDetail
  ]
})
export class JobsModule {}
