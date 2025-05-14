import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { PublicationService } from 'src/app/pages/publication/publication.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {
  messageDraft: string = '';
  selectedFile: File | null = null;

  constructor(private router: Router, private publicationService: PublicationService) {}

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    const allowedTypes = ['image/png', 'image/jpeg', 'application/pdf'];

    if (file && allowedTypes.includes(file.type)) {
      this.selectedFile = file;
    } else {
      alert('Fichier non valide (seuls PNG, JPG, PDF)');
      event.target.value = '';
    }
  }

  submitPublication(): void {
    const formData = new FormData();
    formData.append('textContent', this.messageDraft);
    formData.append('tags', ''); // tu peux gérer les tags plus tard
    formData.append('idUser', '123'); // à remplacer par l'id réel de l'utilisateur connecté

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.publicationService.createPublication(formData).subscribe({
      next: () => {
        alert('Publication créée avec succès !');
        this.messageDraft = '';
        this.selectedFile = null;
      },
      error: () => {
        alert('Erreur lors de la création de la publication.');
      }
    });
  }
 
  logout() {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/']);
  }
}
