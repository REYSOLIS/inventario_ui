import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { AssetService } from '../../../core/services/asset.service';
import { CategoryService } from '../../../core/services/category';
import { Category } from '../../../core/models/category/category';

@Component({
  selector: 'app-asset',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: 'asset-form.html',
  styleUrl: 'asset-form.scss'
})
export class AssetFormComponent {

  private fb = inject(FormBuilder);
  private assetService = inject(AssetService);
  private categoryService = inject(CategoryService);
  categories: Category[] = [];

  loading = false;

  ngOnInit(): void {
  this.loadCategories();
}

loadCategories(): void {
  this.categoryService.getAll()
    .subscribe({
      next: (data) => {
        this.categories = data.categories; 
      }
    });
}

  form = this.fb.group({
    serialNumber: ['', Validators.required],
    model: ['', Validators.required],
    status: ['AVAILABLE', Validators.required],
    categoryId: [null, Validators.required],
    purchaseValue: [null, Validators.required]
  });

  save(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.assetService.create(this.form.value)
      .subscribe({
        next: () => {

          alert('Asset creado correctamente');

          this.form.reset({
            status: 'AVAILABLE'
          });

          this.loading = false;
        },
        error: (err) => {

          console.error(err);
          alert('Error al crear asset');

          this.loading = false;
        }
      });
  }
}