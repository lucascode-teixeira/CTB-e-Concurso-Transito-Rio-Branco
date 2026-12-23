from django.shortcuts import render


def inicio(request):
    """Exibe a interface de estudos na página inicial."""
    return render(request, "estudos/index.html")
