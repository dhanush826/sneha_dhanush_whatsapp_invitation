# Sneha & Dhanush — Touch-to-Open Engagement Invitation

A simple, mobile-first Flask invitation. Guests open a public link, touch the envelope, watch the opening animation, and then see the engagement details. There is no WhatsApp share button inside the invitation.

## Event details
- Couple: Sneha & Dhanush
- Date: Thursday, 11 March 2027
- Time: 10:00 AM – 2:00 PM
- Venue: SLM Party Hall
- Location: https://share.google/CiOdKZYDrEs6BOU2J

## Run locally on Windows

Open PowerShell in the folder containing `app.py`:

```powershell
$env:PYTHONPATH = "E:\Lib\site-packages"
python -m pip install -r requirements.txt
python app.py
```

Then open http://127.0.0.1:5000

## Share with everyone

The local address above only works on your own computer. To share with guests:
1. Deploy this Flask project to a public hosting service that supports Python/Flask.
2. Configure the host to run `python app.py` (or use its Python web-service start command).
3. Copy the public HTTPS URL supplied by the host.
4. Paste that URL into WhatsApp chats or groups.

Guests will open the link, touch the envelope, and see the invitation details. They do not need Python or an app installed.

## Customize
Edit `templates/index.html` to change the invitation wording, event details or venue link.
