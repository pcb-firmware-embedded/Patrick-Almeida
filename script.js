document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     VIDEO SCROLL ANIMATION
  ========================================= */

  const videoCards = document.querySelectorAll(".youtube-video-item");

  if (videoCards.length > 0) {
    if ("IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          threshold: 0.15
        }
      );

      videoCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 90}ms`;
        videoObserver.observe(card);
      });
    } else {
      videoCards.forEach((card) => {
        card.classList.add("is-visible");
      });
    }
  }


  /* =========================================
     FEATURED PROJECTS SCROLL ANIMATION
  ========================================= */

  const projects = document.querySelectorAll(".project");

  if (projects.length > 0) {
    if ("IntersectionObserver" in window) {
      const projectObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -40px 0px"
        }
      );

      projects.forEach((project, index) => {
        project.style.transitionDelay = `${index * 100}ms`;
        projectObserver.observe(project);
      });
    } else {
      projects.forEach((project) => {
        project.classList.add("is-visible");
      });
    }
  }


  /* =========================================
     CONTACT FORM
  ========================================= */

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      console.log("Contact form submitted.");
    });
  }
});


const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    emailjs.send(
        "service_6z6n3mi",
        "template_yjjsntp",
        {

            from_name: document.getElementById("name").value,

            reply_to: document.getElementById("email").value,

            subject: document.getElementById("subject").value,

            message: document.getElementById("message").value

        }

    ).then(function () {

        alert("Message sent successfully!");

        form.reset();

    }).catch(function (error) {

        alert("Failed to send message.");

        console.log(error);

    });

});