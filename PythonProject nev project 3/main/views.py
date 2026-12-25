
from django.shortcuts import render, redirect
from django.contrib import messages

from .models import Project, Service, Contact


def index(request):
    projects = Project.objects.all().order_by('-id')
    services = Service.objects.all()

    if request.method == 'POST':
        name = request.POST.get('name', '').strip()
        email = request.POST.get('email', '').strip()
        message = request.POST.get('message', '').strip()

        if name and email and message:
            Contact.objects.create(
                name=name,
                email=email,
                message=message
            )
            messages.success(request, 'Xabaringiz yuborildi!')
        else:
            messages.error(request, 'Barcha maydonlarni to‘ldiring!')

        return redirect('/#contact')

    return render(request, 'index.html', {
        'projects': projects,
        'services': services
    })
