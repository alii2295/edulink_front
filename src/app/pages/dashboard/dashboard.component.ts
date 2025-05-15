import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.services';
import { PublicationService } from 'src/app/pages/publication/publication.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  messageDraft: string = '';
  selectedFile: File | null = null;
  user: any = null;
   currentUser: string = 'Invité';
  searchTerm: string = ''; // 🔍 Le champ de recherche
  constructor(
    private router: Router,
    private publicationService: PublicationService,
    private authService: AuthService
  ) {}

ngOnInit(): void {
  this.user = this.authService.getCurrentUser(); // Peut être utile pour id

  this.authService.getUserInfo().subscribe({
    next: (userInfo: any) => {
      // 🔧 Utilise bien "firstName" et "lastName" comme dans la réponse
      this.currentUser = `${userInfo.firstName} ${userInfo.lastName}`;
      console.log("User info chargé:", this.currentUser);
    },
    error: (err) => {
      console.error('Erreur récupération utilisateur:', err);
      this.currentUser = 'Invité';
    }
  });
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

  submitPublication(): void {
    const formData = new FormData();
    formData.append('textContent', this.messageDraft);
    formData.append('tags', '');
    formData.append('idUser', this.user?.id || ''); // Utiliser l'id réel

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

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/']);
  }
}
