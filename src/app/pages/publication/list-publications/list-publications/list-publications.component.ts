import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { PublicationService } from '../../publication.service';
import { Publication } from 'src/app/models/publication.model';
import { jwtDecode } from 'jwt-decode';
import { Commentaire } from 'src/app/models/Commentaire.model';

interface JwtPayload {
  sub: string;
}

@Component({
  selector: 'app-list-publications',
  templateUrl: './list-publications.component.html',
  styleUrls: ['./list-publications.component.css']
})
export class ListPublicationsComponent implements OnInit,OnChanges {
  publications: (Publication & { likedByCurrentUser?: boolean, showComments?: boolean })[] = [];
  commentInput: { [publicationId: string]: string } = {};
  currentUserId: string | null = null;

  @Input() searchTerm: string = '';
  filteredPublications: (Publication & { likedByCurrentUser?: boolean, showComments?: boolean })[] = [];

  constructor(private publicationService: PublicationService) {}

  ngOnInit(): void {
this.currentUserId = localStorage.getItem('user_id');
  console.log('ID utilisateur courant:', this.currentUserId);
    this.getPublications();
  }
 ngOnChanges(changes: SimpleChanges): void {
    if (changes['searchTerm']) {
      this.filterPublications();
    }
  }
 getUserIdFromToken(): string | null {
  const token = localStorage.getItem('access_token');
  if (!token) return null;

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return decoded.sub; // 'sub' contient l'ID de l'utilisateur
  } catch (err) {
    console.error('Erreur de décodage du token', err);
    return null;
  }
}


 getPublications(): void {
  this.publicationService.getAllPublications().subscribe({
    next: (data) => {
      console.log('Publications reçues:', data);  // <--- Ajoute ce log
      this.publications = data.map(pub => ({
        ...pub,
        likedByCurrentUser: this.currentUserId && Array.isArray(pub.likes)
          ? pub.likes.includes(this.currentUserId)
          : false,
        comments: pub.comments?.map(comment => ({
          ...comment,
          timestamp: comment.timestamp || Date.now()
        })) || [],
        showComments: false
      }));
      this.filterPublications();
    },
    error: (err) => {
      console.error('Erreur lors de la récupération des publications', err);
    }
  });
}


  toggleComments(publicationId: string): void {
    const publication = this.publications.find(pub => pub.id === publicationId);
    if (publication) {
      publication.showComments = !publication.showComments;
    }
  }

  onDelete(publicationId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette publication ?')) {
      this.publicationService.deletePublication(publicationId).subscribe({
        next: () => {
          this.publications = this.publications.filter(p => p.id !== publicationId);
          this.filterPublications();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression de la publication', err);
        }
      });
    }
  }

  onLike(publication: Publication): void {
  if (!publication.id || !this.currentUserId) return;

  // Vérifie si l'utilisateur a déjà liké la publication
  const hasLiked = publication.likedByCurrentUser;

  const observable = hasLiked
    ? this.publicationService.removeLike(publication.id, this.currentUserId)
    : this.publicationService.addLike(publication.id, this.currentUserId);

  observable.subscribe({
    next: (updatedPublication) => {
      // Met à jour la liste des publications
      this.publications = this.publications.map(pub =>
        pub.id === updatedPublication.id
          ? {
              ...updatedPublication,
              likedByCurrentUser: updatedPublication.likes.includes(this.currentUserId!)
            }
          : pub
      );

      // Refiltrage si nécessaire (par exemple pour une recherche)
      this.filterPublications();
    },
    error: (err) => {
      console.error(`Erreur lors de la ${hasLiked ? 'suppression' : 'création'} du like`, err);
    }
  });
}

  onAddComment(publicationId: string): void {
    const commentText = this.commentInput[publicationId]?.trim();
    const userId = localStorage.getItem('user_id');

    if (!this.currentUserId || !commentText || !userId) return;

    const comment: Commentaire = {
      userId,
      text: commentText
    };

    this.publicationService.addComment(publicationId, comment).subscribe({
      next: (updatedPublication) => {
        this.publications = this.publications.map(pub =>
          pub.id === updatedPublication.id
            ? {
                ...updatedPublication,
                comments: updatedPublication.comments?.map(c => ({
                  ...c,
                  timestamp: c.timestamp || Date.now()
                })) || [],
                likedByCurrentUser: pub.likedByCurrentUser,
                showComments: pub.showComments
              }
            : pub
        );
        this.commentInput[publicationId] = '';
        this.filterPublications();
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du commentaire', err);
      }
    });
  }

  onDeleteComment(publicationId: string, commentId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce commentaire ?')) {
      this.publicationService.deleteComment(publicationId, commentId).subscribe({
        next: (updatedPublication) => {
          this.publications = this.publications.map(pub =>
            pub.id === updatedPublication.id
              ? {
                  ...updatedPublication,
                  likedByCurrentUser: pub.likedByCurrentUser,
                  showComments: pub.showComments
                }
              : pub
          );
          this.filterPublications();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression du commentaire', err);
        }
      });
    }
  }

  filterPublications(): void {
  const term = this.searchTerm.toLowerCase().trim();

  this.filteredPublications = this.publications.filter(pub => {
    const firstName = pub.firstName?.toLowerCase() || '';
    const lastName = pub.lastName?.toLowerCase() || '';
    const textContent = pub.textContent?.toLowerCase() || '';
    const tags = Array.isArray(pub.tags) ? pub.tags : [];

    const matchesTags = tags.some(tag => tag.toLowerCase().includes(term));

    return (
      firstName.includes(term) ||
      lastName.includes(term) ||
      textContent.includes(term) ||
      matchesTags
    );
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




}
