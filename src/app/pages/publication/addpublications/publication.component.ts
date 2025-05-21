import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PublicationService } from 'src/app/pages/publication/publication.service';

// Déclaration pour utiliser Bootstrap Modal sans erreur TypeScript
declare var bootstrap: any;

@Component({
  selector: 'app-publication',
  templateUrl: './publication.component.html',
  styleUrls: ['./publication.component.css']
})
export class PublicationComponent {
  messageDraft: string = '';
  selectedFile: File | null = null;
  private modal: any;

  constructor(private router: Router, private publicationService: PublicationService) {}

  openModal(): void {
    const modalElement = document.getElementById('createPostModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
      this.modal.show();
    }
  }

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

  extractTags(message: string): string[] {
    const tagPattern = /#\w+/g;
    return message.match(tagPattern) || [];
  }

  submitPublication(): void {
    const userId = localStorage.getItem('user_id');

    if (!userId) {
      alert("Utilisateur non connecté !");
      return;
    }

    const tags = this.extractTags(this.messageDraft);

    const formData = new FormData();
    formData.append('textContent', this.messageDraft);
    formData.append('tags', tags.join(','));
    formData.append('idUser', userId);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.publicationService.createPublication(formData).subscribe({
      next: () => {
        alert('Publication créée avec succès !');
        this.messageDraft = '';
        this.selectedFile = null;

        // Fermer le modal
        if (this.modal) {
          this.modal.hide();
        }

        // Recharger la page pour voir la nouvelle publication
        window.location.reload();
      },
      error: () => {
        alert('Erreur lors de la création de la publication.');
      }
    });
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/']);
  }
}
