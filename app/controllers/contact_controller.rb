class ContactController < ApplicationController
  def index
    if request.post?
      flash[:notice] = "Thank you for your message, we will contact you soon."
      redirect_to contact_path
    end
  end
end
