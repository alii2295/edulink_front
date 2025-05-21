import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.services';
import { User } from 'src/app/models/user';
import { Publication } from 'src/app/models/publication.model';
import { PublicationService } from '../publication/publication.service';

interface ExtendedPublication extends Publication {
  likedByCurrentUser?: boolean;
  showComments?: boolean;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  publications: ExtendedPublication[] = [];
  loading = true;
  loadingPublications = false;

  constructor(
    private authService: AuthService,
    private publicationService: PublicationService
  ) {}

  ngOnInit(): void {
    this.authService.getUserInfo().subscribe({
      next: (data: User) => {
        this.user = data;
        this.loading = false;

        if (this.user?.id) {
          this.loadUserPublications(this.user.id);
        }
      },
      error: (err) => {
        console.error('Erreur lors de la récupération du profil :', err);
        this.loading = false;
      }
    });
  }

  loadUserPublications(userId: string): void {
    this.loadingPublications = true;
    this.publicationService.getPublicationsByUser(userId).subscribe({
      next: (publications: Publication[]) => {
        // On étend chaque publication pour ajouter likedByCurrentUser et showComments
        this.publications = publications.map(pub => ({
          ...pub,
          likedByCurrentUser: false,
          showComments: false
        }));
        this.loadingPublications = false;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des publications :', err);
        this.loadingPublications = false;
      }
    });
  }
getImageUrl(fileName?: string): string {
  if (!fileName) {
    return ''; // Retourner une chaîne vide ou une image par défaut si l'URL est vide
  }
  const formattedFileName = fileName.replace(/\\/g, '/');
  const imageUrl = `http://localhost:8580/${formattedFileName}`;
  console.log('Image URL:', imageUrl);  // Log pour vérifier l'URL
  return imageUrl;
}
 onDelete(publicationId: string) {
  if (!publicationId) return;

  if (confirm('Voulez-vous vraiment supprimer cette publication ?')) {
    this.publicationService.deletePublication(publicationId).subscribe({
      next: () => {
        // Supprime la publication de la liste locale
        this.publications = this.publications.filter(pub => pub.id !== publicationId);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression :', err);
        alert('La suppression a échoué.');
      }
    });
  }
}


  onLike(publication: ExtendedPublication) {
    // Exemple simple d'alternance du like
    publication.likedByCurrentUser = !publication.likedByCurrentUser;
    // TODO: appeler service pour like/unlike en backend
  }

  toggleComments(publicationId: string) {
    const pub = this.publications.find(p => p.id === publicationId);
    if (pub) {
      pub.showComments = !pub.showComments;
    }
  }

  onDeleteComment(publicationId: string, commentId: string) {
    // TODO: Implémenter suppression de commentaire
  }

}
