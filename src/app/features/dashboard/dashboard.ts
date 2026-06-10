import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { AssetService } from '../../core/services/asset.service';

import { MatDialog } from '@angular/material/dialog';



@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {

  constructor(
  private dialog: MatDialog,
) {}
  
  private fb = inject(FormBuilder);
  private assetService = inject(AssetService);

  displayedColumns: string[] = [
    'folio',
    'serialNumber',
    'model',
    'status',
    'category'
  ];

  dataSource: any[] = [];

  totalElements = 0;
  pageSize = 5;
  pageIndex = 0;

  form = this.fb.group({
    serialNumber: [''],
    model: [''],
    status: [''],
    categoryId: ['']
  });

  ngOnInit(): void {
    this.loadAssets();
  }

  loadAssets(): void {

    const params = {
      ...this.form.value,
      page: this.pageIndex,
      size: this.pageSize
    };

    this.assetService.search(params)
      .subscribe(response => {

        this.dataSource = response.content;
        this.totalElements = response.totalElements;
      });
  }

  search(): void {
    this.pageIndex = 0;
    this.loadAssets();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadAssets();
  }

  downloadReport() {
  this.assetService.downloadReport().subscribe({
    next: (res) => {

      const base64 = res.fileBase64;
      const fileName = res.fileName;

      const blob = this.base64ToBlob(base64, 'application/zip');

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();

      window.URL.revokeObjectURL(url);
    },
    error: (err) => {
      console.error('Error al descargar reporte ZIP', err);
    }
  });
}

private base64ToBlob(base64: string, mimeType: string): Blob {
  const byteCharacters = atob(base64);

  const byteNumbers = Array.from(byteCharacters, c => c.charCodeAt(0));

  const byteArray = new Uint8Array(byteNumbers);

  return new Blob([byteArray], { type: mimeType });
 }

 
}
